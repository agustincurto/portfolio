// Builds the two CV PDFs in public/ from the same data as the site:
//   npm run cv
// Roles, dates, stack, education and links come from lib/data.ts; the extra
// detail only the PDFs show (bullets, per-role tech) lives in lib/cv.ts.
// Needs Node 22.18+ (it imports the .ts files directly) and Google Chrome.
import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { CV_EXTRA_EDUCATION, CV_ROLES, CV_TEACHING } from "../lib/cv.ts"
import {
  EDUCATION,
  FACULTY,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  ROLES,
  SITE_URL,
  STACK,
  TEACHING,
  UNIVERSITY,
} from "../lib/data.ts"
import { period, yearsSince } from "../lib/dates.ts"

const CHROME =
  process.env.CHROME_PATH ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(
    existsSync,
  )
if (!CHROME) throw new Error("Chrome not found, set CHROME_PATH")

const now = Date.now()
const years = yearsSince(PROFILE.careerStart, now)
const email = Buffer.from(PROFILE.emailEncoded, "base64").toString().split("").reverse().join("")
const updated = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(now)
const fonts = pathToFileURL(path.resolve("node_modules/@fontsource")).href

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const host = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
const when = (start, end) => period(start, end).replace(" - now", " - Present")

const profile = `${PROFILE.role} with ${years} years of experience building backend systems, mostly in Python and Go, for
  satellites, machine learning platforms, energy optimization and real estate. Currently at ${PROFILE.company}, and
  co-founder of ${PROFILE.startup.name}, a software company in ${PROFILE.location.split(",")[0]} that builds its own
  products and software for clients. B.Sc. in Computer Science from the ${UNIVERSITY.name}, where I also taught.`

function role(r, detail, full) {
  const bullets = full ? (detail?.highlights ?? []) : []
  const tech = full ? (detail?.tech ?? []) : []
  return `
  <article class="role">
    <header>
      <h3>${esc(r.title)} <span class="at">·</span> ${r.url ? `<a href="${r.url}">${esc(r.company)}</a>` : esc(r.company)}</h3>
      <span class="date">${when(r.start, r.end)}</span>
    </header>
    <p>${esc(r.summary)}${!full && detail?.stack ? ` <span class="stack">Stack: ${esc(detail.stack)}.</span>` : ""}</p>
    ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
    ${tech.length ? `<p class="tech">${tech.map(esc).join(" · ")}</p>` : ""}
  </article>`
}

function page(full) {
  const projects = PROJECTS.filter((p) => p.url?.startsWith("http"))
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(PROFILE.name)} - CV</title>
<style>
  ${[400, 500, 600, 700, 800]
    .map(
      (w) => `@font-face { font-family: "Schibsted Grotesk"; font-weight: ${w};
      src: url("${fonts}/schibsted-grotesk/files/schibsted-grotesk-latin-${w}-normal.woff2") format("woff2"); }`,
    )
    .join("\n")}
  @font-face { font-family: "Martian Mono"; font-weight: 400;
    src: url("${fonts}/martian-mono/files/martian-mono-latin-400-normal.woff2") format("woff2"); }

  @page { size: A4; margin: 12mm 14mm 11mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root { --ink: #16224b; --muted: #5b6585; --line: #dfe3ee; --red: #c32929; }
  body { font-family: "Schibsted Grotesk", system-ui, sans-serif; color: var(--ink);
    font-size: 9pt; line-height: 1.36; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  a { color: inherit; text-decoration: none; }

  .top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px;
    padding-bottom: 10px; border-bottom: 2px solid var(--ink); }
  h1 { font-size: 23pt; font-weight: 800; letter-spacing: -0.02em; line-height: 1.05; }
  h1 .first { color: var(--red); }
  .title { font-size: 11pt; font-weight: 600; margin-top: 3px; }
  .contact { text-align: right; font-size: 8.4pt; color: var(--muted); line-height: 1.55; }
  .contact a { color: var(--ink); }

  section { margin-top: 10px; }
  h2 { font-family: "Martian Mono", monospace; font-weight: 400; font-size: 7.6pt; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--red); margin-bottom: 5px; }
  .summary { color: var(--ink); }

  .role { margin-bottom: ${full ? "7px" : "5px"}; break-inside: avoid; }
  .role header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .role h3 { font-size: 10pt; font-weight: 700; }
  .role h3 a { color: var(--ink); }
  .role .at { color: var(--muted); font-weight: 400; }
  .role .date { font-family: "Martian Mono", monospace; font-size: 7.6pt; color: var(--muted); white-space: nowrap; }
  .role p { color: var(--muted); }
  .role ul { margin: 3px 0 0 14px; }
  .role li { margin-top: 1px; }
  .role li::marker { color: var(--red); }
  .role .stack { color: var(--ink); }
  .role .tech { font-family: "Martian Mono", monospace; font-size: 7pt; margin-top: 3px; color: var(--muted); }

  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 22px; }
  .rows { display: grid; grid-template-columns: 100px 1fr; gap: 3px 12px; }
  .rows dt { font-weight: 700; }
  .rows dd { color: var(--muted); }
  .edu { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 4px; break-inside: avoid; }
  .edus { display: grid; grid-template-columns: 1fr 1fr; gap: 0 28px; }
  .edu b { font-weight: 700; }
  .edu span { color: var(--muted); }
  .edu .date { font-family: "Martian Mono", monospace; font-size: 7.6pt; color: var(--muted); white-space: nowrap; text-align: right; }
  .project { break-inside: avoid; }
  .project b { font-weight: 700; }
  .project span { color: var(--muted); }
  .project a { font-family: "Martian Mono", monospace; font-size: 7pt; color: var(--red); }

  .updated { font-family: "Martian Mono", monospace; font-size: 6.8pt; }
</style>
</head>
<body>
  <div class="top">
    <div>
      <h1><span class="first">${esc(PROFILE.name.split(" ")[0])}</span> ${esc(PROFILE.name.split(" ").slice(1).join(" "))}</h1>
      <p class="title">${esc(PROFILE.role)} · ${esc(PROFILE.location)}</p>
    </div>
    <div class="contact">
      <a href="mailto:${email}">${email}</a><br>
      <a href="${SITE_URL}">${host(SITE_URL)}</a><br>
      <a href="${PROFILE.github}">${host(PROFILE.github)}</a> · <a href="${PROFILE.linkedin}">LinkedIn</a><br>
      <span class="updated">Updated ${updated}</span>
    </div>
  </div>

  <section>
    <h2>Profile</h2>
    <p class="summary">${profile}</p>
  </section>

  <section>
    <h2>Experience</h2>
    ${ROLES.map((r) => role(r, CV_ROLES[r.company], full)).join("")}
  </section>

  <section>
    <h2>Teaching</h2>
    ${TEACHING.map((r) => role(r, CV_TEACHING[r.title], full)).join("")}
  </section>

  ${
    full
      ? `<section>
    <h2>Projects</h2>
    <div class="grid">
      ${projects
        .map(
          (p) => `<p class="project"><b>${esc(p.name)}</b> <span>· ${esc(p.kind)}</span><br>
        <span>${esc(p.description)}</span> <a href="${p.url}">${esc(p.label ?? host(p.url))}</a></p>`,
        )
        .join("")}
    </div>
  </section>`
      : ""
  }

  <section>
    <h2>Skills</h2>
    <dl class="rows">
      ${STACK.map((s) => `<dt>${esc(s.label)}</dt><dd>${s.items.map(esc).join(", ")}</dd>`).join("")}
      <dt>Spoken</dt><dd>${LANGUAGES.map(esc).join(", ")}</dd>
    </dl>
  </section>

  <section>
    <h2>Education</h2>
    <div class="${full ? "" : "edus"}">
    ${EDUCATION.map(
      (
        e,
      ) => `<div class="edu"><div><b>${esc(e.title)}</b><br><span>${esc(UNIVERSITY.name)} (${esc(FACULTY.name)})</span></div>
      <div class="date">${esc(e.years)}<br>GPA ${esc(e.gpa)}</div></div>`,
    ).join("")}
    ${
      full
        ? CV_EXTRA_EDUCATION.map(
            (e) => `<div class="edu"><div><b>${esc(e.title)}</b><br><span>${esc(e.school)}</span></div>
      <div class="date">${esc(e.years)}<br>GPA ${esc(e.gpa)}</div></div>`,
          ).join("")
        : ""
    }
    </div>
  </section>
</body>
</html>`
}

const tmp = mkdtempSync(path.join(tmpdir(), "cv-"))
try {
  for (const [full, file] of [
    [false, PROFILE.resumeShort],
    [true, PROFILE.resumeFull],
  ]) {
    const html = path.join(tmp, full ? "full.html" : "short.html")
    writeFileSync(html, page(full))
    const out = path.resolve("public", file.replace(/^\//, ""))
    execFileSync(
      CHROME,
      [
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--allow-file-access-from-files",
        `--user-data-dir=${path.join(tmp, "chrome")}`,
        `--print-to-pdf=${out}`,
        pathToFileURL(html).href,
      ],
      { stdio: "ignore" },
    )
    console.log(`cv: ${path.relative(process.cwd(), out)}`)
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
