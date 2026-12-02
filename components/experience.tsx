import { ROLES, TEACHING } from "@/lib/data"
import { CareerTimeline } from "./career-timeline"
import { RoleList } from "./role-list"

export function Experience({ buildTime }: { buildTime: number }) {
  return (
    <section className="block" id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <div className="head">
          <h2 id="experience-title">Where I&apos;ve worked</h2>
          <p>Eight companies, from my own startup to the largest e-commerce company in Latin America.</p>
        </div>

        <h3 className="subhead">Industry</h3>
        <CareerTimeline buildTime={buildTime} />
        <RoleList roles={ROLES} />

        <div className="subhead-row" id="teaching">
          <h3 className="subhead">Teaching</h3>
          <p>Teaching at the university where I studied, and in Argentina&apos;s national programming program.</p>
        </div>
        <RoleList roles={TEACHING} />
      </div>
    </section>
  )
}
