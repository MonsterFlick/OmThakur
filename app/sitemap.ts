import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-08";

  return [
    {
      url: "https://omthakur.in",
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: "https://omthakur.in/resume",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
