import type { Metadata, Viewport } from "next"
import "@fontsource/schibsted-grotesk/400.css"
import "@fontsource/schibsted-grotesk/500.css"
import "@fontsource/schibsted-grotesk/600.css"
import "@fontsource/schibsted-grotesk/700.css"
import "@fontsource/schibsted-grotesk/800.css"
import "@fontsource/schibsted-grotesk/900.css"
import "@fontsource/martian-mono/400.css"
import "@fontsource/martian-mono/500.css"
import "./globals.css"
import { Footer } from "@/components/footer"
import { Nav } from "@/components/nav"
import { PROFILE, SITE_URL, UNIVERSITY } from "@/lib/data"

const description =
  "Agustín Curto Strasorier, software engineer from Córdoba, Argentina. Building systems for real estate, machine learning, aerospace and energy since 2018, mostly in Python."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} | Software engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${PROFILE.name} | Software engineer`,
    description,
    url: "/",
    images: ["/agustin-curto-strasorier.jpg"],
    type: "profile",
  },
  twitter: { card: "summary" },
}

export const viewport: Viewport = {
  themeColor: "#F7F8FC",
}

// Runs before paint so a saved dark theme doesn't flash light first.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  image: `${SITE_URL}/agustin-curto-strasorier.jpg`,
  jobTitle: PROFILE.role,
  worksFor: [
    { "@type": "Organization", name: PROFILE.company },
    { "@type": "Organization", name: PROFILE.startup.name, url: PROFILE.startup.url },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Córdoba", addressCountry: "AR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: UNIVERSITY.name, url: UNIVERSITY.url },
  knowsLanguage: ["es", "en"],
  sameAs: [PROFILE.linkedin, PROFILE.github],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  )
}
