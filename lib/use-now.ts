"use client"

import { useEffect, useState } from "react"

// Starts from the build time so the server and client render the same
// markup, then switches to the real clock after hydration.
export function useNow(initial: number, every?: number) {
  const [now, setNow] = useState(initial)

  useEffect(() => {
    setNow(Date.now())
    if (!every) return
    const id = setInterval(() => setNow(Date.now()), every)
    return () => clearInterval(id)
  }, [every])

  return now
}
