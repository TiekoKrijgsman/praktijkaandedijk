import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  // Evaluated once at `next build`, so it stays truthful for every deploy
  const lastModified = new Date()

  return [
    {
      url: "https://praktijkaandedijk.com",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://praktijkaandedijk.com/contact",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]
}
