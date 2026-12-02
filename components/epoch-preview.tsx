"use client"

import { useNow } from "@/lib/use-now"

const format = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
})

export function EpochPreview({ buildTime }: { buildTime: number }) {
  const now = useNow(buildTime, 1000)
  return (
    <div className="tool-demo" aria-hidden="true">
      <div className="in" suppressHydrationWarning>
        {Math.floor(now / 1000)}
      </div>
      <div className="out" suppressHydrationWarning>
        {format.format(now)}
      </div>
      <div className="rel">Right now</div>
    </div>
  )
}
