"use client"

import { useState } from "react"
import { decodeEmail } from "@/lib/email"

const HOLD_MS = 900

export function RevealEmail() {
  const [email, setEmail] = useState<string | null>(null)
  const [holding, setHolding] = useState(false)
  const [copied, setCopied] = useState(false)
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null)

  function start() {
    setHolding(true)
    setTimer(setTimeout(() => setEmail(decodeEmail()), HOLD_MS))
  }

  function stop() {
    setHolding(false)
    if (timer) clearTimeout(timer)
  }

  async function copy() {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  if (email) {
    return (
      <div className="reveal">
        <a className="mail" href={`mailto:${email}`}>
          {email}
        </a>
        <button className="btn primary sm" type="button" onClick={copy}>
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
    )
  }

  return (
    <div className="reveal">
      <button
        className={holding ? "hold holding" : "hold"}
        type="button"
        style={{ ["--hold" as string]: `${HOLD_MS}ms` }}
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && !holding && start()}
        onKeyUp={stop}
      >
        <span>Press and hold to show my email</span>
      </button>
      <small>It&apos;s hidden to keep spam bots out.</small>
    </div>
  )
}
