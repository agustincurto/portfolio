import { EDUCATION, FACULTY, LANGUAGES, UNIVERSITY } from "@/lib/data"

const Faculty = () => (
  <a href={FACULTY.url} target="_blank" rel="noopener noreferrer">
    {FACULTY.name}
  </a>
)

const University = () => (
  <a href={UNIVERSITY.url} target="_blank" rel="noopener noreferrer">
    {UNIVERSITY.name}
  </a>
)

export function Education() {
  return (
    <section className="block" id="education" aria-labelledby="education-title">
      <div className="wrap">
        <div className="head">
          <h2 id="education-title">Education</h2>
          <p>
            Computer Science at <Faculty />, <University />.
          </p>
        </div>

        <div className="edu">
          {EDUCATION.map((e) => (
            <div className="card" key={e.title}>
              <span className="years-sm">{e.years}</span>
              <h3>{e.title}</h3>
              <p>
                {e.local}, <Faculty />, <University />
              </p>
              <span className="gpa">GPA {e.gpa}</span>
            </div>
          ))}
          <div className="card">
            <span className="years-sm">Languages</span>
            <h3>Spanish and English</h3>
            <p>{LANGUAGES.join(", ")}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
