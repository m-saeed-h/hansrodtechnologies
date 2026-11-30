import type { MetadataRoute } from "next";

// Fixed date so the sitemap is built once at build time.
// Bump it when you make meaningful content changes.
const LAST_UPDATED = new Date("2026-11-30");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hansrodtechnologies.com",
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
