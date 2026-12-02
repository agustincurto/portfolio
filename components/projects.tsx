import Link from "next/link"
import { PROJECTS, type Project } from "@/lib/data"

function ProjectLink({ project }: { project: Project }) {
  if (!project.url) return null
  if (project.url.startsWith("/")) {
    return (
      <Link className="project-link" href={project.url}>
        {project.label}
      </Link>
    )
  }
  return (
    <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
      {project.label}
    </a>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const className = ["card", "project", project.featured && "featured", project.compact && "compact"]
    .filter(Boolean)
    .join(" ")

  return (
    <div className={className}>
      <span className="kind">{project.kind}</span>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="project-foot">
        <ProjectLink project={project} />
        {project.status && <span className="status-tag">{project.status}</span>}
      </div>
    </div>
  )
}

export function Projects() {
  const main = PROJECTS.filter((p) => !p.compact)
  const compact = PROJECTS.filter((p) => p.compact)

  return (
    <section className="block" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="head">
          <h2 id="projects-title">Projects</h2>
          <p>Products we build at Frangus, work for clients and things I make on the side.</p>
        </div>

        <ul className="projects">
          {main.map((project) => (
            <li key={project.name} className={project.featured ? "featured" : undefined}>
              <ProjectCard project={project} />
            </li>
          ))}
          {compact.length > 0 && (
            <li className="compact-stack">
              {compact.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}
