// Plain DOM logic for the epoch converter. The React component renders the
// markup and mounts this on top of it; returns a cleanup function.
export function mountEpochConverter(root) {
  // Config
  const LOCALE = "en-GB" // display locale for dates
  const DEFAULT_ZONES = ["UTC", "America/New_York", "Europe/London", "Asia/Tokyo"]
  const STORE_KEY = "epoch-converter:zones"

  // Helpers
  const $ = (s) => root.querySelector(s)
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
  const pad = (n, l = 2) => String(Math.abs(n)).padStart(l, "0")
  const MAX_MS = 8.64e15
  const Y2038 = 2147483647000
  const LOCAL_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
  const UNIT_MS = { s: 1000, ms: 1, us: 1e-3, ns: 1e-6 }
  const UNIT_NAME = { s: "seconds", ms: "milliseconds", us: "microseconds", ns: "nanoseconds" }
  const SPANS = [
    ["year", 31556952000],
    ["month", 2629746000],
    ["day", 86400000],
    ["hour", 3600000],
    ["minute", 60000],
    ["second", 1000],
  ]

  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k)
        return v ? JSON.parse(v) : d
      } catch {
        return d
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v))
      } catch {}
    },
  }

  function announce(msg) {
    const a = $("#announce")
    a.textContent = ""
    setTimeout(() => (a.textContent = msg), 30)
  }

  async function copy(text, el) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = document.createElement("textarea")
      t.value = text
      t.style.position = "fixed"
      t.style.opacity = "0"
      document.body.appendChild(t)
      t.select()
      try {
        document.execCommand("copy")
      } catch {}
      t.remove()
    }
    if (el) {
      el.setAttribute("data-copied", "")
      clearTimeout(el._t)
      el._t = setTimeout(() => el.removeAttribute("data-copied"), 1200)
    }
    announce("Copied " + text)
  }
  root.addEventListener("click", (e) => {
    const v = e.target.closest("[data-copy]")
    if (v) copy(v.dataset.copy, v)
  })
  const copyBtn = (text) => `<button class="val" data-copy="${esc(text)}">${esc(text)}</button>`

  // Time zone math
  const partsFmt = {}
  function tzParts(ms, tz) {
    const f = (partsFmt[tz] ||= new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      era: "short",
    }))
    const o = {}
    for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value
    let y = +o.year
    if (o.era && /^B/.test(o.era)) y = 1 - y
    return { y, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second }
  }
  function utcFromParts(y, mo, d, h = 0, mi = 0, s = 0, ms = 0) {
    const t = new Date(0)
    t.setUTCFullYear(y, mo - 1, d)
    t.setUTCHours(h, mi, s, ms)
    return t.getTime()
  }
  function tzOffset(ms, tz) {
    // minutes east of UTC
    const p = tzParts(ms, tz)
    const base = Math.floor(ms / 1000) * 1000
    return Math.round((utcFromParts(p.y, p.mo, p.d, p.h, p.mi, p.s) - base) / 60000)
  }
  function wallToEpoch(y, mo, d, h, mi, s, tz) {
    const guess = utcFromParts(y, mo, d, h, mi, s)
    const o1 = tzOffset(guess, tz)
    let t = guess - o1 * 60000
    const o2 = tzOffset(t, tz)
    if (o2 !== o1) t = guess - o2 * 60000
    return t
  }
  const fmtOffset = (m) => `UTC${m < 0 ? "−" : "+"}${pad(Math.floor(Math.abs(m) / 60))}:${pad(Math.abs(m) % 60)}`
  const zoneLabel = (tz) => (tz === "UTC" ? "UTC" : tz.split("/").pop().replace(/_/g, " "))

  function fmtIn(ms, tz, opts) {
    return new Intl.DateTimeFormat(LOCALE, { timeZone: tz, ...opts }).format(new Date(ms))
  }

  // Parsing
  function relUnit(tok) {
    tok = tok.toLowerCase()
    if (/^(s|secs?|seconds?)$/.test(tok)) return "s"
    if (/^(m|mins?|minutes?)$/.test(tok)) return "m"
    if (/^(h|hrs?|hours?)$/.test(tok)) return "h"
    if (/^(d|days?)$/.test(tok)) return "d"
    if (/^(w|wks?|weeks?)$/.test(tok)) return "w"
    if (/^(mo|mons?|months?)$/.test(tok)) return "mo"
    if (/^(y|yrs?|years?)$/.test(tok)) return "y"
    return null
  }
  const REL_MS = { s: 1000, m: 60000, h: 3600000, d: 86400000, w: 604800000, mo: 2629746000, y: 31556952000 }
  function addCal(ms, unit, n) {
    if (unit === "mo" || unit === "y") {
      const d = new Date(ms)
      unit === "mo" ? d.setMonth(d.getMonth() + n) : d.setFullYear(d.getFullYear() + n)
      return d.getTime()
    }
    return ms + n * REL_MS[unit]
  }
  function detectUnit(digits) {
    return digits <= 11 ? "s" : digits <= 14 ? "ms" : digits <= 17 ? "us" : "ns"
  }

  function parseInput(raw, forced = "auto") {
    const s = raw.trim()
    if (!s) return { empty: true }
    const compact = s.replace(/[,_\s]/g, "")
    if (/^-?\d+(\.\d+)?$/.test(compact)) {
      const intDigits = compact
        .replace("-", "")
        .split(".")[0]
        .replace(/^0+(?=\d)/, "").length
      const unit = forced === "auto" ? detectUnit(intDigits) : forced
      let ms
      if (unit === "ns" && !compact.includes(".")) ms = Number(BigInt(compact) / 1000n) / 1000
      else ms = Number(compact) * UNIT_MS[unit]
      return { ms, kind: "number", unit, digits: intDigits }
    }
    const low = s.toLowerCase()
    const now = Date.now()
    if (low === "now") return { ms: now, kind: "text" }
    if (["today", "yesterday", "tomorrow"].includes(low)) {
      const d = new Date(now)
      d.setHours(0, 0, 0, 0)
      d.setDate(d.getDate() + { today: 0, yesterday: -1, tomorrow: 1 }[low])
      return { ms: d.getTime(), kind: "text" }
    }
    let m = low.match(/^(?:now\s*)?([+-])\s*(\d+)\s*([a-z]+)$/)
    if (m && relUnit(m[3])) return { ms: addCal(now, relUnit(m[3]), (m[1] === "-" ? -1 : 1) * +m[2]), kind: "text" }
    m = low.match(/^(\d+)\s*([a-z]+)\s+ago$/)
    if (m && relUnit(m[2])) return { ms: addCal(now, relUnit(m[2]), -m[1]), kind: "text" }
    m = low.match(/^in\s+(\d+)\s*([a-z]+)$/)
    if (m && relUnit(m[2])) return { ms: addCal(now, relUnit(m[2]), +m[1]), kind: "text" }

    let str = s
    if (/^\d{4}-\d{2}-\d{2} \d/.test(str)) str = str.replace(" ", "T")
    const t = Date.parse(str)
    if (!isNaN(t)) return { ms: t, kind: "date", dateOnly: /^\d{4}-\d{2}-\d{2}$/.test(s) }
    return {
      error: `“${s}” isn’t a timestamp or a date this tool can read. Try 1764601335, 2026-12-01T12:00:00Z or now-2h.`,
    }
  }
  const valid = (r) => r && !r.error && !r.empty && Number.isFinite(r.ms) && Math.abs(r.ms) <= MAX_MS

  // Humanizing
  function relative(ms) {
    const diff = ms - Date.now(),
      a = Math.abs(diff)
    if (a < 1000) return "Right now"
    const i = SPANS.findIndex(([, v]) => a >= v)
    const parts = []
    let rest = a
    for (const [name, v] of SPANS.slice(i, i + 2)) {
      const q = Math.floor(rest / v)
      rest -= q * v
      if (q) parts.push(`${q.toLocaleString("en")} ${name}${q === 1 ? "" : "s"}`)
    }
    const txt = parts.join(" and ")
    return diff < 0 ? `${txt[0].toUpperCase()}${txt.slice(1)} ago` : `In ${txt}`
  }
  function durationText(ms) {
    const neg = ms < 0
    let rest = Math.abs(ms)
    const units = [
      ["day", 86400000],
      ["hour", 3600000],
      ["minute", 60000],
      ["second", 1000],
      ["millisecond", 1],
    ]
    const parts = []
    for (const [n, v] of units) {
      const q = Math.floor(rest / v)
      rest -= q * v
      if (q) parts.push(`${q.toLocaleString("en")} ${n}${q === 1 ? "" : "s"}`)
    }
    if (!parts.length) return "0 seconds"
    const out = parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts.at(-1) : parts[0]
    return (neg ? "Minus " : "") + out
  }
  const num = (n, d = 6) =>
    Number.isInteger(n) ? n.toLocaleString("en") : n.toLocaleString("en", { maximumFractionDigits: d })

  function isoLocal(d) {
    const off = -Math.round(d.getTimezoneOffset()),
      y = d.getFullYear()
    const yy = y < 0 || y > 9999 ? (y < 0 ? "-" : "+") + pad(y, 6) : pad(y, 4)
    return `${yy}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}${off < 0 ? "-" : "+"}${pad(Math.floor(Math.abs(off) / 60))}:${pad(Math.abs(off) % 60)}`
  }
  function isoWeek(d) {
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
    const day = t.getUTCDay() || 7
    t.setUTCDate(t.getUTCDate() + 4 - day)
    return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7)
  }

  // State
  const state = {
    unit: "auto",
    round: "local",
    ms: null,
    parsed: null,
    zones: store.get(STORE_KEY, DEFAULT_ZONES).filter((z) => {
      try {
        new Intl.DateTimeFormat("en", { timeZone: z })
        return true
      } catch {
        return false
      }
    }),
  }

  // Main render
  const input = $("#ts")

  function render() {
    const r = parseInput(input.value, state.unit)
    state.parsed = r
    const ro = $("#readout"),
      det = $("#detected")
    const show = (ok) => {
      $("#cols").hidden = !ok
      $("#adjust").hidden = !ok
      $("#ruler-wrap").hidden = !ok
    }

    if (r.empty) {
      det.textContent = ""
      ro.innerHTML = `<p class="empty">Paste a timestamp above, or press “Use now” to start from the current time.</p>`
      show(false)
      state.ms = null
      return
    }
    if (!valid(r)) {
      det.textContent = ""
      ro.innerHTML = `<p class="error">${esc(r.error || "That moment is outside the range a JavaScript date can represent (about ±275,000 years from 1970).")}</p>`
      show(false)
      state.ms = null
      return
    }
    state.ms = r.ms
    show(true)

    if (r.kind === "number")
      det.textContent =
        state.unit === "auto" ? `Read as ${UNIT_NAME[r.unit]} (${r.digits} digits)` : `Read as ${UNIT_NAME[r.unit]}`
    else if (r.dateOnly) det.textContent = "Date without a time is read as midnight UTC"
    else if (r.kind === "text") det.textContent = "Read relative to now"
    else det.textContent = "Read as a date"
    root.querySelectorAll(".entry .seg button").forEach((b) => {
      b.style.textDecoration =
        state.unit === "auto" && r.kind === "number" && b.dataset.unit === r.unit ? "underline" : ""
    })

    const ms = r.ms,
      d = new Date(ms)
    const msPart = d.getMilliseconds()
    const off = tzOffset(ms, LOCAL_TZ)
    ro.innerHTML = `
    <p class="date">${esc(fmtIn(ms, LOCAL_TZ, { weekday: "long", day: "numeric", month: "long", year: "numeric" }))}</p>
    <div class="time">${esc(fmtIn(ms, LOCAL_TZ, { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }))}${msPart ? `<span style="color:var(--muted)">.${pad(msPart, 3)}</span>` : ""}<small>${esc(zoneLabel(LOCAL_TZ))}, ${fmtOffset(off)}</small></div>
    <div class="rel" id="rel">${esc(relative(ms))}</div>`

    renderFormats(ms, d)
    renderZones(ms)
    renderRuler(ms)
    syncUrl()
  }

  function renderFormats(ms, d) {
    const sec = Math.floor(ms / 1000)
    const msInt = Math.floor(ms)
    const doy = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 86400000 + 1
    const leap = new Date(d.getFullYear(), 1, 29).getDate() === 29
    const rows = [
      ["Unix seconds", String(sec)],
      ["Milliseconds", String(msInt)],
      ["Microseconds", (BigInt(msInt) * 1000n).toString()],
      ["ISO 8601, UTC", d.toISOString()],
      ["ISO 8601, your offset", isoLocal(d)],
      ["RFC 2822 / HTTP", d.toUTCString()],
      ["SQL datetime, UTC", d.toISOString().replace("T", " ").slice(0, -5)],
      ["Spreadsheet serial", (ms / 86400000 + 25569).toFixed(6).replace(/\.?0+$/, "")],
      [
        "Calendar, your time",
        `Day ${doy} of ${leap ? 366 : 365}, ISO week ${isoWeek(d)}, Q${Math.floor(d.getMonth() / 3) + 1}`,
      ],
      ["32-bit signed int", sec >= -2147483648 && sec <= 2147483647 ? "Fits" : "Overflows"],
    ]
    $("#formats").innerHTML = rows
      .map(([k, v]) => `<div class="row"><dt>${k}</dt><dd>${copyBtn(v)}</dd></div>`)
      .join("")
  }

  function renderZones(ms) {
    const list = [LOCAL_TZ, ...state.zones.filter((z) => z !== LOCAL_TZ)]
    $("#zones").innerHTML = list
      .map((tz) => {
        const isLocal = tz === LOCAL_TZ
        const t = fmtIn(ms, tz, {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hourCycle: "h23",
        })
        return `<li class="zone${isLocal ? " local" : ""}">
      <div class="name">${esc(zoneLabel(tz))}<span>${isLocal ? "Your time, " : ""}${esc(tz)}</span></div>
      <span class="off">${fmtOffset(tzOffset(ms, tz))}</span>
      ${isLocal ? "<span></span>" : `<button class="rm" data-rm="${esc(tz)}" aria-label="Remove ${esc(tz)}">×</button>`}
      ${copyBtn(t)}
    </li>`
      })
      .join("")
  }

  function renderRuler(ms) {
    const now = Date.now()
    let a = Math.min(0, ms, now),
      b = Math.max(Y2038, ms, now)
    const padMs = (b - a) * 0.04
    a -= padMs
    b += padMs
    const pos = (t) => ((t - a) / (b - a)) * 100
    const ya = new Date(a).getUTCFullYear(),
      yb = new Date(b).getUTCFullYear()
    const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5]
    const step = steps.find((s) => (yb - ya) / s <= 7) || 1e5
    let html = `<div class="track"></div><div class="band" style="left:${pos(0)}%;width:${pos(Y2038) - pos(0)}%" title="Range of a signed 32-bit Unix timestamp"></div>`
    for (let y = Math.ceil(ya / step) * step; y <= yb; y += step) {
      const p = pos(utcFromParts(y, 1, 1))
      if (p > 2 && p < 98) html += `<span class="tick" style="left:${p}%"><span>${y}</span></span>`
    }
    const marks = [
      { cls: "you", t: ms, label: "This timestamp" },
      { cls: "now", t: now, label: "Now" },
      { cls: "epoch", t: 0, label: "Unix epoch, 1970" },
      { cls: "y38", t: Y2038, label: "32-bit limit, 2038" },
    ]
    const placed = []
    for (const m of marks) {
      const p = pos(m.t)
      const row = m.cls === "you" ? 0 : 1
      const clash = placed.some((q) => q.row === row && Math.abs(q.p - p) < 14)
      const side = p < 10 ? " l" : p > 90 ? " r" : ""
      html += `<div class="mk ${m.cls}" style="left:${p}%" title="${esc(m.label)}"><i></i>${clash ? "" : `<span class="lab${side}">${esc(m.label)}</span>`}</div>`
      if (!clash) placed.push({ p, row })
    }
    $("#ruler").innerHTML = html
    const sec = Math.floor(ms / 1000)
    $("#ruler-note").textContent =
      Math.abs(ms - now) < 1000
        ? "The shaded band is the range a signed 32-bit integer can hold."
        : `${ms < 0 ? "Before the Unix epoch, so the timestamp is negative. " : ""}${sec > 2147483647 ? "Past 19 January 2038: systems that store time as a 32-bit integer will overflow here." : "The shaded band is the range a signed 32-bit integer can hold."}`
  }

  // Live clock
  let lastSec = null
  let frame = 0
  function tick() {
    const now = Date.now(),
      s = Math.floor(now / 1000)
    $("#clock-ms").textContent = "." + pad(now % 1000, 3)
    if (s !== lastSec) {
      lastSec = s
      $("#clock-s").textContent = s
      $("#clock-val").dataset.copy = String(s)
      if (state.ms !== null) {
        const rel = $("#rel")
        if (rel) rel.textContent = relative(state.ms)
        const nowMk = root.querySelector(".mk.now")
        if (nowMk && s % 30 === 0) renderRuler(state.ms)
      }
    }
    frame = requestAnimationFrame(tick)
  }

  // Events: main
  input.addEventListener("input", render)
  $("#use-now").addEventListener("click", () => {
    input.value = String(Math.floor(Date.now() / 1000))
    render()
    input.focus()
  })

  root.querySelectorAll(".entry .seg button").forEach((b) =>
    b.addEventListener("click", () => {
      state.unit = b.dataset.unit
      root.querySelectorAll(".entry .seg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)))
      render()
    }),
  )
  root.querySelectorAll("[data-round]").forEach((b) =>
    b.addEventListener("click", () => {
      state.round = b.dataset.round
      root.querySelectorAll("[data-round]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)))
    }),
  )
  $("#adjust").addEventListener("click", (e) => {
    const op = e.target.closest("[data-op]")?.dataset.op
    if (!op || state.ms === null) return
    const d = new Date(state.ms),
      U = state.round === "utc"
    const set = {
      sod: () => (U ? d.setUTCHours(0, 0, 0, 0) : d.setHours(0, 0, 0, 0)),
      eod: () => (U ? d.setUTCHours(23, 59, 59, 999) : d.setHours(23, 59, 59, 999)),
      som: () => (U ? (d.setUTCDate(1), d.setUTCHours(0, 0, 0, 0)) : (d.setDate(1), d.setHours(0, 0, 0, 0))),
      soy: () => (U ? (d.setUTCMonth(0, 1), d.setUTCHours(0, 0, 0, 0)) : (d.setMonth(0, 1), d.setHours(0, 0, 0, 0))),
      "-1d": () => (U ? d.setUTCDate(d.getUTCDate() - 1) : d.setDate(d.getDate() - 1)),
      "+1d": () => (U ? d.setUTCDate(d.getUTCDate() + 1) : d.setDate(d.getDate() + 1)),
    }
    set[op]()
    const r = state.parsed
    const unit = r && r.kind === "number" ? r.unit : "s"
    const t = d.getTime()
    input.value =
      unit === "s"
        ? String(Math.floor(t / 1000))
        : unit === "ms"
          ? String(t)
          : unit === "us"
            ? (BigInt(t) * 1000n).toString()
            : (BigInt(t) * 1000000n).toString()
    render()
  })

  $("#zones").addEventListener("click", (e) => {
    const tz = e.target.closest("[data-rm]")?.dataset.rm
    if (!tz) return
    state.zones = state.zones.filter((z) => z !== tz)
    store.set(STORE_KEY, state.zones)
    render()
  })
  $("#add-zone").addEventListener("submit", (e) => {
    e.preventDefault()
    const raw = $("#zone-input").value.trim()
    if (!raw) return
    const match =
      ALL_ZONES.find((z) => z.toLowerCase() === raw.toLowerCase()) ||
      ALL_ZONES.find((z) => zoneLabel(z).toLowerCase() === raw.toLowerCase())
    if (!match) {
      $("#zone-input").setCustomValidity("Pick a zone from the list, like Europe/Madrid")
      $("#zone-input").reportValidity()
      return
    }
    if (!state.zones.includes(match)) state.zones.push(match)
    store.set(STORE_KEY, state.zones)
    $("#zone-input").value = ""
    render()
  })
  $("#zone-input").addEventListener("input", (e) => e.target.setCustomValidity(""))

  const onKey = (e) => {
    if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
      e.preventDefault()
      input.focus()
      input.select()
    }
  }
  document.addEventListener("keydown", onKey)

  let urlTimer
  function syncUrl() {
    clearTimeout(urlTimer)
    urlTimer = setTimeout(() => {
      try {
        const u = new URL(location.href)
        input.value.trim() ? u.searchParams.set("t", input.value.trim()) : u.searchParams.delete("t")
        history.replaceState(null, "", u)
      } catch {}
    }, 400)
  }

  // Time zone list
  let ALL_ZONES = []
  try {
    ALL_ZONES = Intl.supportedValuesOf("timeZone")
  } catch {}
  if (!ALL_ZONES.length)
    ALL_ZONES = [
      "UTC",
      "America/New_York",
      "America/Chicago",
      "America/Los_Angeles",
      "America/Sao_Paulo",
      "America/Argentina/Buenos_Aires",
      "Europe/London",
      "Europe/Madrid",
      "Europe/Berlin",
      "Asia/Kolkata",
      "Asia/Tokyo",
      "Australia/Sydney",
    ]
  if (!ALL_ZONES.includes("UTC")) ALL_ZONES.unshift("UTC")
  $("#tz-list").innerHTML = ALL_ZONES.map((z) => `<option value="${esc(z)}">`).join("")

  // Tool: date to timestamp
  const bZone = $("#b-zone")
  bZone.innerHTML = [
    `<option value="${esc(LOCAL_TZ)}">Your time (${esc(LOCAL_TZ)})</option>`,
    ...ALL_ZONES.filter((z) => z !== LOCAL_TZ).map((z) => `<option>${esc(z)}</option>`),
  ].join("")
  ;(() => {
    const n = new Date()
    $("#b-date").value = `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`
    $("#b-time").value = `${pad(n.getHours())}:${pad(n.getMinutes())}:00`
  })()
  let builtMs = null
  function renderBuild() {
    const dv = $("#b-date").value,
      tv = $("#b-time").value || "00:00"
    const out = $("#b-out")
    if (!dv) {
      out.innerHTML = '<div class="row"><dt>Result</dt><dd class="hint">Pick a date</dd></div>'
      builtMs = null
      return
    }
    const [y, mo, d] = dv.split("-").map(Number)
    const [h, mi, s = 0] = tv.split(":").map(Number)
    const tz = bZone.value
    builtMs = wallToEpoch(y, mo, d, h, mi, s, tz)
    const back = tzParts(builtMs, tz)
    const gap = back.h !== h || back.mi !== mi
    out.innerHTML = `
    <div class="row"><dt>Unix seconds</dt><dd>${copyBtn(String(Math.floor(builtMs / 1000)))}</dd></div>
    <div class="row"><dt>Milliseconds</dt><dd>${copyBtn(String(builtMs))}</dd></div>
    <div class="row"><dt>ISO 8601, UTC</dt><dd>${copyBtn(new Date(builtMs).toISOString())}</dd></div>
    ${gap ? '<div class="row"><dt>Note</dt><dd class="hint">That clock time is skipped by a daylight saving change in this zone, so it was moved to the nearest valid time.</dd></div>' : ""}`
  }
  ;["#b-date", "#b-time", "#b-zone"].forEach((s) => $(s).addEventListener("input", renderBuild))
  $("#b-send").addEventListener("click", () => {
    if (builtMs === null) return
    input.value = String(Math.floor(builtMs / 1000))
    render()
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
    input.focus({ preventScroll: true })
  })

  // Tool: duration
  function renderDuration() {
    const raw = $("#d-in").value.trim().toLowerCase()
    let ms = null
    const c = raw.replace(/[,_\s]/g, "")
    if (/^-?\d+(\.\d+)?$/.test(c)) ms = Number(c) * Number($("#d-unit").value)
    else if (raw) {
      const re = /(\d+(?:\.\d+)?)\s*([a-z]+)/g
      let m,
        total = 0,
        ok = true,
        any = false
      const leftover = raw.replace(re, "").replace(/[\s,]|and/g, "")
      while ((m = re.exec(raw))) {
        const u = m[2] === "ms" ? "ms" : relUnit(m[2])
        if (!u) {
          ok = false
          break
        }
        total += Number(m[1]) * (u === "ms" ? 1 : REL_MS[u])
        any = true
      }
      if (ok && any && !leftover) ms = total
    }
    const human = $("#d-human"),
      out = $("#d-out")
    if (ms === null || !Number.isFinite(ms)) {
      human.textContent = raw ? "Use a number, or units like 2h 30m, 3 days, 45s." : ""
      human.style.color = raw ? "var(--danger)" : ""
      out.innerHTML = ""
      return
    }
    human.style.color = ""
    human.textContent = durationText(Math.round(ms))
    const rows = [
      ["Seconds", ms / 1000],
      ["Minutes", ms / 60000],
      ["Hours", ms / 3600000],
      ["Days", ms / 86400000],
      ["Weeks", ms / 604800000],
      ["Milliseconds", ms],
    ]
    out.innerHTML = rows.map(([k, v]) => `<div class="row"><dt>${k}</dt><dd>${copyBtn(num(v, 4))}</dd></div>`).join("")
  }
  ;["#d-in", "#d-unit"].forEach((s) => $(s).addEventListener("input", renderDuration))

  // Tool: batch
  let batchRows = []
  function renderBatch() {
    const lines = $("#batch")
      .value.split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 2000)
    batchRows = lines.map((l) => {
      const r = parseInput(l)
      if (!valid(r)) return { input: l, bad: true }
      const d = new Date(r.ms)
      return {
        input: l,
        as: r.kind === "number" ? UNIT_NAME[r.unit] : "date",
        utc: d.toISOString(),
        local: isoLocal(d),
        rel: relative(r.ms),
      }
    })
    const bad = batchRows.filter((r) => r.bad).length
    $("#batch-count").textContent = lines.length
      ? `${lines.length} line${lines.length === 1 ? "" : "s"}${bad ? `, ${bad} not recognised` : ""}`
      : "Nothing to convert yet"
    $("#batch-table").innerHTML = lines.length
      ? `<thead><tr><th>Input</th><th>Read as</th><th>UTC</th><th>Your time</th><th>Relative</th></tr></thead><tbody>${batchRows
          .map((r) =>
            r.bad
              ? `<tr><td>${esc(r.input)}</td><td class="bad" colspan="4">Not a timestamp or date</td></tr>`
              : `<tr><td>${esc(r.input)}</td><td>${r.as}</td><td>${copyBtn(r.utc)}</td><td>${copyBtn(r.local)}</td><td>${esc(r.rel)}</td></tr>`,
          )
          .join("")}</tbody>`
      : ""
  }
  $("#batch").addEventListener("input", renderBatch)
  $("#batch-csv").addEventListener("click", (e) => {
    const q = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
    const csv = [
      "input,read_as,utc,local,relative",
      ...batchRows.map((r) => (r.bad ? `${q(r.input)},,,,` : [r.input, r.as, r.utc, r.local, r.rel].map(q).join(","))),
    ].join("\n")
    copy(csv, null)
    const b = e.currentTarget
    b.textContent = "Copied"
    setTimeout(() => (b.textContent = "Copy as CSV"), 1200)
  })

  // Boot
  let initial = null
  try {
    initial = new URL(location.href).searchParams.get("t")
  } catch {}
  input.value = initial || String(Math.floor(Date.now() / 1000))
  render()
  renderBuild()
  renderDuration()
  renderBatch()
  frame = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(urlTimer)
    document.removeEventListener("keydown", onKey)
  }
}
