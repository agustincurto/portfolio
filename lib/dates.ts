import type { YearMonth } from "./data"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export const monthIndex = ([year, month]: YearMonth) => year * 12 + (month - 1)

export function currentMonth(now: number): YearMonth {
  const d = new Date(now)
  return [d.getFullYear(), d.getMonth() + 1]
}

export function period(start: YearMonth, end?: YearMonth) {
  const from = `${MONTHS[start[1] - 1]} ${start[0]}`
  if (!end) return `${from} - now`
  const to = `${MONTHS[end[1] - 1]} ${end[0]}`
  return start[0] === end[0] ? `${MONTHS[start[1] - 1]} - ${to}` : `${from} - ${to}`
}

export function yearsSince(start: YearMonth, now: number) {
  return Math.floor((monthIndex(currentMonth(now)) - monthIndex(start)) / 12)
}
