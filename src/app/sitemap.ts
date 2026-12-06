import type { MetadataRoute } from "next";
import { destinationRepository } from "@/data/repository";
import { budgetPageSlugs } from "@/domain/seo";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const destinations = await destinationRepository.list();
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/destinations`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/methodologie`, changeFrequency: "monthly", priority: 0.3 },
    ...destinations.map((d) => ({
      url: `${SITE_URL}/destination/${d.slug}`,
      lastModified: d.costs.flight.paris.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...budgetPageSlugs().map((slug) => ({ url: `${SITE_URL}/${slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
