import Image from "next/image"
import { PROFILE } from "@/lib/data"
import { YearsOfExperience } from "./years"

export function Hero({ buildTime }: { buildTime: number }) {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <p className="who">
            <b>{PROFILE.role}</b>
            <span>Working remotely</span>
          </p>
          <h1>
            <span className="first">Agustín</span> Curto Strasorier
          </h1>
          <p className="intro">
            Software engineer from {PROFILE.location}. For the last <YearsOfExperience buildTime={buildTime} /> years
            I&apos;ve been building the systems behind satellites, machine learning platforms, energy optimization and
            real estate, mostly in Python. In 2025 I started {PROFILE.startup.name}, where we build our own products and
            software for our clients.
          </p>
          <div className="ctas">
            <a className="btn primary" href="#contact">
              Get in touch
            </a>
            <a className="btn outline" href={PROFILE.resumeShort}>
              Download CV
            </a>
          </div>
        </div>
        <div className="portrait">
          <Image src="/agustin-curto-strasorier.jpg" alt={PROFILE.name} width={320} height={320} priority />
        </div>
      </div>
    </section>
  )
}
