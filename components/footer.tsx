import { PROFILE } from "@/lib/data"

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        <ul>
          <li>
            <a href={PROFILE.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={PROFILE.github}>GitHub</a>
          </li>
          <li>
            <a href="/#contact">Email</a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
