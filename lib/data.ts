export const SITE_URL = "https://www.agustincurtostrasorier.com"

export const PROFILE = {
  name: "Agustín Curto Strasorier",
  role: "Senior Software Engineer",
  company: "Compass",
  startup: { name: "Frangus", url: "https://frangus.com.ar/" },
  location: "Córdoba, Argentina",
  // Reversed and base64 encoded so scrapers reading the page or the repo
  // don't pick it up. Decoded in the browser after a click, see lib/email.ts.
  emailEncoded: "bW9jLmxpYW1nQHJlaXJvc2FydHNvdHJ1Y25pdHN1Z2E=",
  github: "https://github.com/agustincurto",
  linkedin: "https://www.linkedin.com/in/agustin-curto-strasorier-95338799/",
  resumeShort: "/AgustinCurtoStrasorier_short.pdf",
  resumeFull: "/AgustinCurtoStrasorier_full.pdf",
  careerStart: [2018, 4] as YearMonth,
}

// Months are 1-based. A role without `end` is the current one.
export type YearMonth = [number, number]

export type Role = {
  company: string
  url?: string
  // Brand colour for the role, light and dark theme. Defaults to the site red.
  color?: [string, string]
  title: string
  start: YearMonth
  end?: YearMonth
  domain: string
  summary: string
}

export const ROLES: Role[] = [
  {
    company: "Frangus",
    url: "https://frangus.com.ar/",
    title: "Co-founder",
    start: [2025, 3],
    domain: "Own company",
    color: ["#2d8bbc", "#2d8bbc"],
    summary:
      "My own startup, based in Córdoba. We build our own software products and also develop products for our clients, alongside my work at Compass.",
  },
  {
    company: "Compass",
    url: "https://www.compass.com/",
    title: "Senior Software Engineer",
    start: [2023, 11],
    domain: "Real estate",
    summary:
      "Working on the platform behind Compass, a US real estate brokerage that pairs agents with software to make searching for and selling a home faster and smarter.",
  },
  {
    company: "Splight",
    url: "https://www.splight.com/",
    title: "Software Engineer",
    start: [2023, 2],
    end: [2023, 7],
    domain: "Energy",
    summary:
      "Built parts of an energy optimization platform designed to deliver fast, configurable and cost-effective solutions at scale.",
  },
  {
    company: "Plank",
    url: "https://joinplank.com/",
    title: "Blockchain Developer",
    start: [2022, 7],
    end: [2022, 11],
    domain: "Climate / Web3",
    summary:
      "Designed and built, end to end, a carbon credits management product, including the minting and trading of a proprietary NFT.",
  },
  {
    company: "Satellogic",
    url: "https://satellogic.com/",
    title: "Backend Engineer",
    start: [2021, 9],
    end: [2022, 6],
    domain: "Aerospace",
    summary:
      "Built and maintained the distributed, asynchronous operations platform used to run Satellogic's fleet of Earth-observation satellites.",
  },
  {
    company: "Mercado Libre",
    url: "https://www.mercadolibre.com/",
    title: "Backend Engineer",
    start: [2019, 11],
    end: [2021, 9],
    domain: "Machine learning",
    summary:
      "Part of the team behind Mercado Libre's company-wide machine learning platform, used by teams across Latin America's largest e-commerce company.",
  },
  {
    company: "Bitlogic",
    url: "https://www.bitlogic.io/",
    title: "Software Developer",
    start: [2018, 12],
    end: [2019, 10],
    domain: "Government",
    summary:
      "Built the migration service for a national immigration system, moving and cleaning the records held in the legacy platform.",
  },
  {
    company: "Akkadian Labs",
    url: "https://www.akkadianlabs.com/",
    title: "Software Developer",
    start: [2018, 4],
    end: [2018, 12],
    domain: "Telephony",
    summary: "Developed a receptionist console for high-traffic call centers.",
  },
]

export const TEACHING: Role[] = [
  {
    company: "FaMAF, UNC",
    url: "https://www.famaf.unc.edu.ar/",
    title: "Teaching Assistant",
    start: [2023, 9],
    end: [2026, 11],
    domain: "University",
    summary:
      "Teaching assistant (Profesor Ayudante A) in the Computer Science section of FaMAF, the faculty where I studied.",
  },
  {
    company: "Argentina Programa",
    title: "Lead Instructor",
    start: [2023, 5],
    end: [2023, 10],
    domain: "National program",
    summary:
      "Taught two courses in Argentina's national programming program: Imperative Programming with JavaScript and Front-End Web Development.",
  },
  {
    company: "FaMAF, UNC",
    url: "https://www.famaf.unc.edu.ar/",
    title: "Student Teaching Assistant",
    start: [2018, 3],
    end: [2020, 2],
    domain: "University",
    summary: "Student teaching assistant (Ayudante Alumno) at FaMAF while finishing my degree.",
  },
]

export type Project = {
  name: string
  kind: string
  description: string
  // External site, or an internal path for things on this site.
  url?: string
  label?: string
  status?: string
  featured?: boolean
  // Small cards; consecutive compact projects share one grid cell.
  compact?: boolean
}

export const PROJECTS: Project[] = [
  {
    name: "Glomerulito",
    kind: "Frangus product",
    description:
      "Management app for clinical and biochemical labs, from sample collection to the final report. Built at Frangus.",
    url: "https://glomerulito.com.ar/",
    label: "glomerulito.com.ar",
    status: "In development",
    featured: true,
  },
  {
    name: "Laboratorio Jesús María",
    kind: "Client site, by Frangus",
    description:
      "Website for a clinical lab in Jesús María, Córdoba: test catalogue, preparation instructions, accepted health insurers and contact by WhatsApp.",
    url: "https://laboratoriojesusmaria.com.ar/",
    label: "laboratoriojesusmaria.com.ar",
  },
  {
    name: "Tablero de Finanzas",
    kind: "Side project",
    description:
      "Personal finance dashboard for Argentina, in pesos and dollars: taxes with Telegram reminders, expenses, accounts, investments, Monotributo limits and shared expenses.",
    url: "https://tablerodefinanzas.netlify.app/",
    label: "tablerodefinanzas.netlify.app",
  },
  {
    name: "Pulsio",
    kind: "Frangus product",
    description:
      "Management app for gyms and trainers: members, payments and classes in one place, so there's less time on admin and more time training.",
    url: "https://pulsio.com.ar/",
    label: "pulsio.com.ar",
  },
  {
    name: "Dev tools",
    kind: "Side project",
    compact: true,
    description: "Browser utilities I use at work, starting with an epoch converter. Cron and JSON tools are next.",
    url: "/#tools",
    label: "See the tools",
  },
  {
    name: "This site",
    kind: "Side project",
    compact: true,
    description: "My portfolio. Next.js with a static export, no CSS framework, light and dark themes.",
    status: "You're here",
  },
]

export const STACK: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "Go", "Java", "JavaScript"] },
  { label: "Frameworks", items: ["Django", "FastAPI", "Flask", "React", "Next.js"] },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "DynamoDB", "Elasticsearch"] },
  { label: "Data processing", items: ["Spark", "Airflow", "Kafka"] },
  {
    label: "Infrastructure",
    items: ["AWS (Lambda, S3, ECS/EKS)", "Docker", "Docker Compose", "Kubernetes", "Terraform", "GitHub Actions"],
  },
  {
    label: "Observability",
    items: ["Datadog", "Grafana", "Prometheus", "Chronosphere", "OpenTelemetry", "Sentry", "OpsGenie"],
  },
  {
    label: "Architecture",
    items: ["Distributed systems", "Microservices", "gRPC", "REST APIs", "Event-driven", "Async processing"],
  },
]

export const UNIVERSITY = { name: "Universidad Nacional de Córdoba", url: "https://www.unc.edu.ar/" }
export const FACULTY = { name: "FaMAF", url: "https://www.famaf.unc.edu.ar/" }

export const EDUCATION = [
  {
    title: "B.Sc. in Computer Science",
    local: "Licenciatura en Ciencias de la Computación",
    years: "2014 - 2020",
    gpa: "8.67 / 10",
  },
  {
    title: "Computer Analyst",
    local: "Analista en Computación",
    years: "2014 - 2017",
    gpa: "8.22 / 10",
  },
]

export const LANGUAGES = ["Spanish (native)", "English (C1, professional)"]

export type Tool = {
  slug: string
  name: string
  description: string
  ready: boolean
  example?: { input: string; output: string }
}

export const TOOLS: Tool[] = [
  {
    slug: "epoch-converter",
    name: "Epoch converter",
    description:
      "Unix timestamps to readable dates and back. Detects seconds, milliseconds, microseconds and nanoseconds, shows any time zone and converts whole log files at once.",
    ready: true,
  },
  {
    slug: "cron",
    name: "Cron expressions",
    description: "Read a cron expression in plain English, or describe a schedule and get the expression back.",
    ready: false,
    example: {
      input: "*/15 9-17 * * 1-5",
      output: "Every 15 minutes, from 9:00 to 17:59, Monday to Friday",
    },
  },
  {
    slug: "json-lint",
    name: "JSON linter",
    description: "Validates JSON and fixes the usual mess: comments, trailing commas, single quotes and unquoted keys.",
    ready: false,
    example: {
      input: "{name: 'Agustín', tags: ['go', 'python',],}",
      output: '{ "name": "Agustín", "tags": ["go", "python"] }',
    },
  },
  {
    slug: "json-one-line",
    name: "JSON to one line",
    description: "Collapses any JSON into a single line, ready for an env var, a curl command or a log query.",
    ready: false,
    example: {
      input: '{\n  "id": 42,\n  "active": true\n}',
      output: '{"id":42,"active":true}',
    },
  },
]
