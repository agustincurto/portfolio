import type { Role } from "@/lib/data"
import { period } from "@/lib/dates"
import { roleColor } from "@/lib/role-color"

export function RoleList({ roles }: { roles: Role[] }) {
  return (
    <ol className="jobs">
      {roles.map((role) => (
        <li
          key={`${role.company}-${role.title}`}
          className={role.end ? "job" : "job current"}
          style={roleColor(role.color)}
        >
          <div>
            <h3>
              <i aria-hidden="true" />
              {role.url ? (
                <a href={role.url} target="_blank" rel="noopener noreferrer">
                  {role.company}
                </a>
              ) : (
                role.company
              )}
            </h3>
            <span className="title">{role.title}</span>
          </div>
          <div>
            <p>{role.summary}</p>
            <span className="tag">{role.domain}</span>
          </div>
          <div className="when">
            <b>{period(role.start, role.end)}</b>
          </div>
        </li>
      ))}
    </ol>
  )
}
