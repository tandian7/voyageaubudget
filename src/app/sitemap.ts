import type { MetadataRoute } from "next";
import { destinationRepository } from "@/data/repository";
import { estimateTripBudget } from "@/domain/budget";
import { budgetPageSlugs } from "@/domain/seo";
import { REFERENCE_TRIP } from "@/lib/trip-query";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const destinations = await destinationRepository.list();
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/destinations/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/inspirations/`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/methodologie/`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/mentions-legales/`, changeFrequency: "yearly", priority: 0.1 },
    { url: `${SITE_URL}/confidentialite/`, changeFrequency: "yearly", priority: 0.1 },
    ...destinations.map((d) => ({
      url: `${SITE_URL}/destination/${d.slug}/`,
      lastModified: estimateTripBudget(d, REFERENCE_TRIP).updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...budgetPageSlugs().map((slug) => ({ url: `${SITE_URL}/${slug}/`, changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
