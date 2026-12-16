import type { MetadataRoute } from "next";
import { PROJECT_DETAILS } from "./data/projectDetails";
import { SITE_URL } from "./lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-16";
  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PROJECT_DETAILS.map((project) => ({
      url: `${SITE_URL}projects/${project.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
