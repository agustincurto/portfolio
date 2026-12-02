import { PROFILE, STACK } from "@/lib/data"

export function Toolbox() {
  return (
    <section className="block" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <div className="head">
          <h2 id="stack-title">Stack</h2>
          <p>
            What I use day to day. Side projects are on <a href={PROFILE.github}>GitHub</a>.
          </p>
        </div>

        <div className="stack">
          {STACK.map((group) => (
            <div className="card" key={group.label}>
              <h3>{group.label}</h3>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
