// Extra detail used only by the PDF CVs (scripts/build-cv.mjs). Everything
// else, such as roles, dates, stack and education, comes from lib/data.ts.
// Keys are the company names used in ROLES and TEACHING.

// `stack` is shown at the end of the role's summary in the short CV; the full
// CV shows `tech` under the bullets instead.
export type CvDetail = { highlights?: string[]; tech?: string[]; stack?: string }

export const CV_ROLES: Record<string, CvDetail> = {
  Frangus: {
    highlights: [],
    tech: [],
  },
  Compass: {
    highlights: [],
    tech: ["Python", "Go", "gRPC microservices", "AWS Lambda", "DynamoDB", "Kafka", "Spark", "Airflow"],
    stack: "Python, Go, gRPC microservices, AWS Lambda, DynamoDB, Kafka, Spark, Airflow",
  },
  Splight: {
    highlights: [
      "Developed and maintained Python and Django applications, with a focus on functionality and performance.",
      "Designed and implemented Kubernetes-based deployments for scalability and high availability.",
      "Tuned application performance, troubleshot production issues and set up testing, deployment and monitoring.",
    ],
    tech: ["Python", "Django", "Docker", "Docker Compose", "Kubernetes", "GitHub CI"],
  },
  Plank: {
    highlights: [
      "Designed, developed and deployed smart contracts in Solidity on the Ethereum and Celo blockchains.",
      "Built the backend of the decentralized application with Python and FastAPI.",
      "Set up automated testing with Brownie and Ganache, reducing defects and speeding up development.",
    ],
    tech: ["Solidity", "Ethereum", "Celo", "Brownie", "Ganache", "Python", "FastAPI", "Docker"],
  },
  Satellogic: {
    highlights: [
      "Designed and developed high-performance Python backend services, with a focus on data integrity and processing speed.",
      "Deployed and operated containerized services on Kubernetes.",
      "Developed and optimized job scheduling algorithms for efficient resource allocation and task execution.",
    ],
    tech: ["Python", "Django", "Celery", "PostgreSQL", "Docker", "Kubernetes"],
    stack: "Python, Django, Celery, PostgreSQL, Docker, Kubernetes",
  },
  "Mercado Libre": {
    highlights: [
      "Designed and developed backend services in Python and Django.",
      "Built a high-performance, multithreaded agent in Go to improve the responsiveness and reliability of backend services.",
      "Found and fixed performance bottlenecks to improve application speed and efficiency.",
    ],
    tech: ["Python", "Django", "Go", "Gin", "PostgreSQL", "Docker", "Artillery", "Datadog", "Kibana", "New Relic"],
    stack: "Python, Go, Django, Gin, PostgreSQL, Docker, Datadog",
  },
  Bitlogic: {
    highlights: [
      "Built the migration service in Go, using its concurrency to process records in parallel.",
      "Designed and built the service APIs with the Goa framework.",
      "Worked with Oracle and MongoDB databases, designing and optimizing queries.",
    ],
    tech: ["Go", "Goa", "MongoDB", "Oracle", "Elasticsearch", "Redshift", "Docker"],
  },
  "Akkadian Labs": {
    highlights: [
      "Wrote behavior-driven tests with Python Behave, shared between stakeholders and developers.",
      "Ran QA: testing and debugging to find issues and keep releases up to standard.",
      "Built a command-line interface with Click to access the backend services.",
    ],
    tech: ["Python", "Behave", "JMeter", "Requests", "Click"],
  },
}

// Teaching entries share a company name, so they are keyed by title.
export const CV_TEACHING: Record<string, CvDetail> = {
  "Teaching Assistant": {
    highlights: [
      "Helped prepare course materials, assignments and exams.",
      "Supported students with questions and assignments during office hours.",
    ],
  },
  "Lead Instructor": {
    highlights: [
      "Developed the course materials, following the program's curriculum.",
      "Taught the theory classes, set the evaluation criteria and guided the assistant instructors in practical sessions.",
    ],
  },
  "Student Teaching Assistant": {
    highlights: ["Supported students with their questions.", "Graded practical assignments."],
  },
}

export const CV_EXTRA_EDUCATION = [
  {
    title: "High school diploma in Social Sciences",
    school: "IPEM N° 272 Domingo Faustino Sarmiento",
    years: "2008 - 2013",
    gpa: "9.03 / 10",
  },
]
