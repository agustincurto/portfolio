"use client"

import { PROFILE } from "@/lib/data"
import { yearsSince } from "@/lib/dates"
import { useNow } from "@/lib/use-now"

export function YearsOfExperience({ buildTime }: { buildTime: number }) {
  const now = useNow(buildTime)
  return <>{yearsSince(PROFILE.careerStart, now)}</>
}
