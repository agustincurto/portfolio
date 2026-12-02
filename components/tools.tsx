import Link from "next/link"
import { TOOLS } from "@/lib/data"
import { EpochPreview } from "./epoch-preview"

export function Tools({ buildTime }: { buildTime: number }) {
  const epoch = TOOLS.find((t) => t.slug === "epoch-converter")!
  const upcoming = TOOLS.filter((t) => !t.ready)

  return (
    <section className="block" id="tools" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="head">
          <h2 id="tools-title">Tools</h2>
          <p>Small utilities I use at work. They run in your browser, nothing is sent anywhere.</p>
        </div>

        <Link className="card tool-feature" href={`/tools/${epoch.slug}/`}>
          <div className="copy">
            <h3>{epoch.name}</h3>
            <p>{epoch.description}</p>
            <span className="btn primary sm">Open</span>
          </div>
          <EpochPreview buildTime={buildTime} />
        </Link>

        <ul className="tool-grid">
          {upcoming.map((tool) => (
            <li className="card tool-card" key={tool.slug}>
              <span className="soon">Coming soon</span>
              <h3>{tool.name}</h3>
              <p>{tool.description}</p>
              {tool.example && (
                <div className="example" aria-label="Example">
                  <code>{tool.example.input}</code>
                  <code>{tool.example.output}</code>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
