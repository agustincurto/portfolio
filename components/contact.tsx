import { PROFILE } from "@/lib/data"
import { RevealEmail } from "./reveal-email"

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="card">
          <h2 id="contact-title">Get in touch</h2>
          <p>For work, a project or anything about the tools, email is the best way to reach me.</p>
          <RevealEmail />
          <div className="ctas">
            <a className="btn ghost" href={PROFILE.linkedin}>
              LinkedIn
            </a>
            <a className="btn ghost" href={PROFILE.github}>
              GitHub
            </a>
            <a className="btn outline" href={PROFILE.resumeFull}>
              Full CV (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
