import type { MetadataRoute } from "next";
import { SITE_URL } from "./_components/ui";

// Fixed dates so the sitemap is built once at build time.
// Bump a page's date when you make meaningful content changes to it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/south-africa`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/united-kingdom`,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects/patel-electrical`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/projects/bakestagram`,
      lastModified: new Date("2026-12-10"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
