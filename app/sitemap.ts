import type { MetadataRoute } from "next"
import { SITE_URL, TOOLS } from "@/lib/data"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...TOOLS.filter((tool) => tool.ready).map((tool) => ({
      url: `${SITE_URL}/tools/${tool.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
