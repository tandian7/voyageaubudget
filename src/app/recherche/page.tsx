import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/SearchResults";
import { destinationRepository } from "@/data/repository";

export const metadata: Metadata = {
  title: "Résultats de recherche",
  robots: { index: false, follow: true },
};

export default async function SearchPage() {
  const destinations = await destinationRepository.list();
  return (
    <Suspense fallback={<p className="shell pt-16 text-muted">Calcul des destinations…</p>}>
      <SearchResults destinations={destinations} />
    </Suspense>
  );
}
