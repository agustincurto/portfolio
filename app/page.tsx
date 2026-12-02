import { Contact } from "@/components/contact"
import { Education } from "@/components/education"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"
import { Toolbox } from "@/components/toolbox"
import { Tools } from "@/components/tools"

export default function Home() {
  const buildTime = Date.now()

  return (
    <>
      <Hero buildTime={buildTime} />
      <Experience buildTime={buildTime} />
      <Projects />
      <Toolbox />
      <Education />
      <Tools buildTime={buildTime} />
      <Contact />
    </>
  )
}
