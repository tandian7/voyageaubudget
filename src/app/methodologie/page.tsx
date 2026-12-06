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
      <h2 className="text-xl font-semibold">Sources automatiques</h2>
      <p>Les coûts sont mis à jour automatiquement chaque mois, sans saisie manuelle :</p>
      <ul className="list-inside list-disc space-y-1">
        <li>
          <strong>Hébergement</strong> : prix par nuit des annonces actives publiées par{" "}
          <a href="https://insideairbnb.com" className="text-brand-700 underline">Inside Airbnb</a> (licence CC BY 4.0) pour
          Lisbonne, Séville, Rome, Athènes, Istanbul, Bangkok, Tokyo et Mexico. Économique : médiane des chambres privées ;
          standard : quart le moins cher des logements entiers ; confort : médiane des logements entiers. Les prix relevés
          reflètent la saison de collecte.
        </li>
        <li>
          <strong>Repas, transport local, activités, excursions</strong> (et hébergement des autres destinations) : un panier
          de référence français, converti avec le niveau des prix à la consommation de chaque pays publié par la{" "}
          <a href="https://data.worldbank.org" className="text-brand-700 underline">Banque mondiale</a>. Cet indicateur
          annuel donne un ordre de grandeur, d&apos;où une fiabilité faible.
        </li>
        <li>
          <strong>Taux de change</strong> : taux de référence de la Banque centrale européenne.
        </li>
        <li>
          <strong>Vols et formalités</strong> : estimations éditoriales en attendant le branchement d&apos;une source de prix
          aériens ; formalités à vérifier sur France Diplomatie.
        </li>
      </ul>
      <p>Si une source est indisponible, la dernière valeur connue est conservée avec sa date d&apos;origine.</p>

      <h2 className="text-xl font-semibold">Sources et fiabilité</h2>
      <p>
        Chaque coût de référence possède une source, une période de validité, une date de mise à jour et un niveau de
        fiabilité : <strong>bonne</strong> avec au moins 5 relevés de moins de 3 mois, <strong>moyenne</strong> avec au moins
        2 relevés de moins de 6 mois, <strong>faible</strong> sinon. Une estimation affiche le niveau le plus faible et la date la plus ancienne des données utilisées. Les tarifs
        aériens, très volatils, sont considérés comme peu fiables tant qu&apos;ils ne proviennent pas d&apos;une source tarifaire en
        temps réel.
      </p>
    </article>
  );
}
