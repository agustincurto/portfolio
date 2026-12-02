"use client"

import { useEffect, useRef } from "react"
import { mountEpochConverter } from "./engine"

const SAMPLE_BATCH = `1700000000
1764601335123
1735689600000000
2038-01-19T03:14:07Z`

export function EpochConverter() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!root.current) return
    return mountEpochConverter(root.current)
  }, [])

  return (
    <div className="epoch" ref={root}>
      <div className="wrap">
        <header className="top">
          <div>
            <h1>Epoch converter</h1>
            <p className="lede">
              Paste a Unix timestamp or type a date. Seconds, milliseconds, microseconds and nanoseconds are detected by
              length.
            </p>
          </div>
          <div className="clock" aria-label="Current Unix time">
            <span className="pulse" aria-hidden="true"></span>
            <button className="val" id="clock-val" title="Copy current Unix seconds">
              <span id="clock-s">0</span>
              <span className="ms" id="clock-ms">
                .000
              </span>
            </button>
            <button className="btn primary small" id="use-now">
              Use now
            </button>
          </div>
        </header>

        <main>
          <section className="panel" aria-labelledby="entry-label">
            <div className="entry">
              <label id="entry-label" htmlFor="ts">
                Timestamp or date
              </label>
              <input
                id="ts"
                autoComplete="off"
                spellCheck={false}
                inputMode="text"
                placeholder="1796137620, 2026-12-01 12:00, now-2h"
              />
              <div className="entry-meta">
                <div className="seg" role="group" aria-label="Read numbers as">
                  <button data-unit="auto" aria-pressed="true">
                    Auto
                  </button>
                  <button data-unit="s" aria-pressed="false">
                    s
                  </button>
                  <button data-unit="ms" aria-pressed="false">
                    ms
                  </button>
                  <button data-unit="us" aria-pressed="false">
                    µs
                  </button>
                  <button data-unit="ns" aria-pressed="false">
                    ns
                  </button>
                </div>
                <span className="hint" id="detected"></span>
              </div>
            </div>

            <div className="readout" id="readout" aria-live="polite"></div>

            <div className="adjust" id="adjust" hidden>
              <div className="seg" role="group" aria-label="Round in">
                <button data-round="local" aria-pressed="true">
                  Your time
                </button>
                <button data-round="utc" aria-pressed="false">
                  UTC
                </button>
              </div>
              <button className="btn small" data-op="sod">
                Start of day
              </button>
              <button className="btn small" data-op="eod">
                End of day
              </button>
              <button className="btn small" data-op="som">
                Start of month
              </button>
              <button className="btn small" data-op="soy">
                Start of year
              </button>
              <button className="btn small" data-op="-1d">
                −1 day
              </button>
              <button className="btn small" data-op="+1d">
                +1 day
              </button>
            </div>

            <div id="ruler-wrap" hidden>
              <div className="ruler" id="ruler" aria-hidden="true"></div>
              <p className="ruler-note" id="ruler-note"></p>
            </div>
          </section>

          <div className="cols" id="cols" hidden>
            <section aria-labelledby="formats-h">
              <h2 id="formats-h">Formats</h2>
              <p className="sub">Click any value to copy it.</p>
              <dl className="rows" id="formats"></dl>
            </section>
            <section aria-labelledby="zones-h">
              <h2 id="zones-h">Around the world</h2>
              <p className="sub">The same moment in other time zones.</p>
              <ul className="zones" id="zones"></ul>
              <form className="add-zone" id="add-zone">
                <input
                  className="input"
                  id="zone-input"
                  list="tz-list"
                  placeholder="Add a time zone, e.g. Asia/Kolkata"
                  aria-label="Time zone to add"
                />
                <button className="btn" type="submit">
                  Add
                </button>
              </form>
              <datalist id="tz-list"></datalist>
            </section>
          </div>

          <section className="tools" aria-labelledby="tools-h">
            <h2 id="tools-h">More tools</h2>
            <div className="tool-grid">
              <div className="tool">
                <h2>Date to timestamp</h2>
                <p className="sub">Pick a wall-clock time in any zone.</p>
                <div className="inline">
                  <label className="field">
                    <span>Date</span>
                    <input className="input" type="date" id="b-date" />
                  </label>
                  <label className="field">
                    <span>Time</span>
                    <input className="input" type="time" step="1" id="b-time" />
                  </label>
                </div>
                <label className="field">
                  <span>Time zone</span>
                  <select id="b-zone"></select>
                </label>
                <dl className="rows" id="b-out"></dl>
                <button className="btn small" id="b-send" style={{ marginTop: 12 }}>
                  Open in converter
                </button>
              </div>

              <div className="tool">
                <h2>Duration</h2>
                <p className="sub">
                  A number of seconds, or something like <span className="kbd">1d 4h 30m</span>.
                </p>
                <div className="inline">
                  <label className="field">
                    <span>Amount</span>
                    <input className="input" id="d-in" defaultValue="93784" autoComplete="off" />
                  </label>
                  <label className="field">
                    <span>Unit for plain numbers</span>
                    <select id="d-unit">
                      <option value="1000">Seconds</option>
                      <option value="1">Milliseconds</option>
                      <option value="60000">Minutes</option>
                      <option value="3600000">Hours</option>
                      <option value="86400000">Days</option>
                    </select>
                  </label>
                </div>
                <p className="big-out" id="d-human" aria-live="polite"></p>
                <dl className="rows" id="d-out"></dl>
              </div>

              <div className="tool wide">
                <h2>Batch convert</h2>
                <p className="sub">One timestamp or date per line, straight from logs or a database dump.</p>
                <textarea
                  id="batch"
                  spellCheck={false}
                  aria-label="Timestamps, one per line"
                  defaultValue={SAMPLE_BATCH}
                />
                <div className="batch-head">
                  <span className="hint" id="batch-count"></span>
                  <button className="btn small" id="batch-csv">
                    Copy as CSV
                  </button>
                </div>
                <div className="table-wrap">
                  <table id="batch-table"></table>
                </div>
              </div>
            </div>
          </section>
        </main>

        <p className="foot">
          Everything runs in your browser. Press <span className="kbd">/</span> to jump to the input.
        </p>
        <div className="sr" aria-live="polite" id="announce"></div>
      </div>
    </div>
  )
}
