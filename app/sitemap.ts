import type { MetadataRoute } from "next"
import { services, siteUrl } from "@/lib/company"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-13")
  return [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...services.map((s) => ({ path: `/services/${s.id}`, priority: 0.8 })),
    { path: "/projects", priority: 0.7 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.9 },
  ].map(({ path, priority }) => ({ url: `${siteUrl}${path}`, lastModified, changeFrequency: "monthly", priority }))
}
