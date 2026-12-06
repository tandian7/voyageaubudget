import type { Metadata } from "next";
import { ASSUMPTIONS } from "@/domain/budget";
import { TIGHT_THRESHOLD } from "@/domain/search";

export const metadata: Metadata = {
  title: "Méthodologie des estimations",
  description: "Comment VoyageAuBudget calcule le coût d'un voyage : hypothèses, sources et niveau de fiabilité.",
  alternates: { canonical: "methodologie/" },
};

const pct = (n: number) => `${Math.round(n * 100)} %`;

export default function MethodologyPage() {
  const a = ASSUMPTIONS;
  return (
    <article className="prose max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Méthodologie</h1>
      <p>
        Nos montants sont des <strong>estimations indicatives</strong> construites à partir de coûts de référence par
        destination. Ce ne sont pas des tarifs disponibles à la réservation : les prix réels des vols et hébergements varient
        selon la date, la demande et le délai de réservation.
      </p>
      <h2 className="text-xl font-semibold">Hypothèses de calcul</h2>
      <ul className="list-inside list-disc space-y-1">
        <li>Transport aérien : vol aller-retour en classe économique par voyageur (x{a.flightMultiplier.confort} en confort).</li>
        <li>Hébergement : une chambre double pour deux voyageurs, nombre de nuits = jours − 1.</li>
        <li>Restauration : coût journalier par personne selon le niveau de confort.</li>
        <li>
          Transport local, activités et excursions : coût de référence ajusté selon le confort (x{a.onSiteMultiplier.economique} en
          économique, x{a.onSiteMultiplier.confort} en confort).
        </li>
        <li>Excursions : une excursion à la journée tous les {a.daysPerExcursion} jours.</li>
        <li>
          Assurance voyage : {a.insurancePerPersonPerDay.economique} à {a.insurancePerPersonPerDay.confort} € par jour et par
          personne.
        </li>
        <li>Formalités : visa, taxes d&apos;entrée et documents, par voyageur.</li>
        <li>Dépenses diverses : {pct(a.miscRateOfDailySpend)} des dépenses quotidiennes (repas, transport, activités).</li>
        <li>Marge pour imprévus : {pct(a.contingencyRate)} du total.</li>
      </ul>
      <h2 className="text-xl font-semibold">Compatibilité avec votre budget</h2>
      <p>
        Une destination est <strong>compatible</strong> si son estimation reste sous {pct(TIGHT_THRESHOLD)} de votre budget,{" "}
        <strong>serrée</strong> entre {pct(TIGHT_THRESHOLD)} et 100 %, et en <strong>dépassement</strong> au-delà.
      </p>
      <h2 className="text-xl font-semibold">Sources et fiabilité</h2>
      <p>
        Chaque coût de référence possède une source, une période de validité, une date de mise à jour et un niveau de
        fiabilité. Une estimation affiche le niveau le plus faible et la date la plus ancienne des données utilisées. Les tarifs
        aériens, très volatils, sont considérés comme peu fiables tant qu&apos;ils ne proviennent pas d&apos;une source tarifaire en
        temps réel.
      </p>
    </article>
  );
}
