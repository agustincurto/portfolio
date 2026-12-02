"use client"

import { ROLES } from "@/lib/data"
import { currentMonth, monthIndex } from "@/lib/dates"
import { useNow } from "@/lib/use-now"
import { roleColor } from "@/lib/role-color"

const ROW = 30

export function CareerTimeline({ buildTime }: { buildTime: number }) {
  const now = useNow(buildTime)
  const today = currentMonth(now)
  const first = Math.min(...ROLES.map((r) => r.start[0]))
  const last = today[0] + 1
  const span = (last - first) * 12
  const x = (index: number) => ((index - first * 12) / span) * 100
  const years = Array.from({ length: last - first }, (_, i) => first + i)
  const roles = [...ROLES].reverse()

  return (
    <div className="card gantt" aria-hidden="true">
      <div className="gantt-inner" style={{ ["--h" as string]: `${roles.length * ROW + 12}px` }}>
        <div className="years">
          {years.map((y) => (
            <span key={y} style={{ left: `${x(y * 12)}%` }}>
              {y}
            </span>
          ))}
        </div>
        <ol className="bars">
          {roles.map((role) => {
            const left = x(monthIndex(role.start))
            const right = role.end ? x(monthIndex(role.end) + 1) : x(monthIndex(today))
            const labelBefore = right > 82
            return (
              <li key={role.company} style={roleColor(role.color)}>
                <div
                  className={role.end ? "bar" : "bar now"}
                  style={{ left: `${left}%`, width: `${Math.max(right - left, 0.8)}%` }}
                />
                <span
                  className="bar-label"
                  style={labelBefore ? { right: `${100 - left + 0.8}%` } : { left: `${right + 0.8}%` }}
                >
                  {role.company}
                </span>
              </li>
            )
          })}
        </ol>
        <div className="today" style={{ left: `${x(monthIndex(today) + new Date(now).getDate() / 31)}%` }}>
          <span>Today</span>
        </div>
      </div>
    </div>
  )
}
