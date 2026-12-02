"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { PROFILE } from "@/lib/data"
import { ThemeToggle } from "./theme-toggle"

const LINKS = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#stack", label: "Stack" },
  { href: "/#education", label: "Education" },
  { href: "/#tools", label: "Tools" },
  { href: "/#contact", label: "Contact" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={scrolled ? "nav scrolled" : "nav"}>
      <div className="wrap">
        <Link className="brand" href="/">
          {PROFILE.name}
        </Link>
        <nav aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="btn ghost sm" href={PROFILE.resumeShort}>
            Resume
          </a>
        </div>
      </div>
    </header>
  )
}
