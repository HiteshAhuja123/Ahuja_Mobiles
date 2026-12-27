import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { servicePages } from "@/data/servicePages";

/**
 * Only real, canonical, indexable URLs. The About and Contact content lives on
 * the homepage (#about, #contact), so there are no separate pages to list.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: business.siteUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    ...servicePages.map((p) => ({
      url: `${business.siteUrl}/services/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p.slug === "mobile-repair-ulhasnagar" ? 0.9 : 0.8,
    })),
  ];
}
