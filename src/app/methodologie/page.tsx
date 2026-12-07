import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/Editorial";
import { ASSUMPTIONS } from "@/domain/budget";
import { TIGHT_THRESHOLD } from "@/domain/search";

export const metadata: Metadata = {
  title: "Méthodologie des estimations",
  description: "Comment VoyageAuBudget calcule le coût d'un voyage, avec ses hypothèses, ses sources et leur niveau de fiabilité.",
  alternates: { canonical: "methodologie/" },
};

const pct = (n: number) => `${Math.round(n * 100)} %`;
const num = (n: number) => n.toLocaleString("fr-FR");

export default function MethodologyPage() {
  const a = ASSUMPTIONS;
  return (
    <article>
      <PageHeader eyebrow={<>Guides <span aria-hidden>/</span> Méthodologie</>} title={<>Comment nous <em className="text-coral-ink">estimons</em> un voyage</>} />
      <div className="shell">
        <div className="prose-editorial">
      <p>
        Nos montants sont des <strong>estimations indicatives</strong> construites à partir de coûts de référence par
        destination. Ce ne sont pas des tarifs disponibles à la réservation. Les prix réels des vols et hébergements varient
        selon la date, la demande et le délai de réservation.
      </p>
      <h2>Hypothèses de calcul</h2>
      <ul>
        <li>Transport aérien : vol aller-retour en classe économique par voyageur (×{num(a.flightMultiplier.confort)} en confort).</li>
        <li>Hébergement : une chambre double pour deux voyageurs, avec une nuit de moins que le nombre de jours.</li>
        <li>Restauration : coût journalier par personne selon le niveau de confort.</li>
        <li>
          Transport local, activités et excursions : coût de référence ajusté selon le confort (×{num(a.onSiteMultiplier.economique)} en
          économique, ×{num(a.onSiteMultiplier.confort)} en confort).
        </li>
        <li>Excursions : une excursion à la journée tous les {a.daysPerExcursion} jours.</li>
        <li>
          Assurance voyage : {num(a.insurancePerPersonPerDay.economique)} à {num(a.insurancePerPersonPerDay.confort)} € par jour et par
          personne.
        </li>
        <li>Formalités : visa, taxes d&apos;entrée et documents, par voyageur.</li>
        <li>Dépenses diverses : {pct(a.miscRateOfDailySpend)} des dépenses quotidiennes (repas, transport, activités).</li>
        <li>Marge pour imprévus : {pct(a.contingencyRate)} du total.</li>
      </ul>
      <h2>Compatibilité avec votre budget</h2>
      <p>
        Une destination est <strong>compatible</strong> si son estimation reste sous {pct(TIGHT_THRESHOLD)} de votre budget,{" "}
        <strong>serrée</strong> entre {pct(TIGHT_THRESHOLD)} et 100 %, et en <strong>dépassement</strong> au-delà.
      </p>
      <h2>Sources automatiques</h2>
      <p>Ces coûts sont mis à jour automatiquement chaque mois, sans saisie manuelle.</p>
      <ul>
        <li>
          <strong>Hébergement</strong> : prix par nuit des annonces actives publiées par{" "}
          <a href="https://insideairbnb.com">Inside Airbnb</a> (licence CC BY 4.0) pour
          Lisbonne, Séville, Rome, Athènes, Istanbul, Bangkok, Tokyo et Mexico. En économique, nous retenons la médiane des
          chambres privées, en standard le quart le moins cher des logements entiers, en confort la médiane des logements entiers. Les prix relevés
          reflètent la saison de collecte.
        </li>
        <li>
          <strong>Repas, transport local, activités, excursions</strong> (et hébergement des autres destinations) : un panier
          de référence français, converti avec le niveau des prix à la consommation de chaque pays publié par la{" "}
          <a href="https://data.worldbank.org">Banque mondiale</a>. Cet indicateur
          annuel donne un ordre de grandeur, d&apos;où une fiabilité faible.
        </li>
        <li>
          <strong>Taux de change</strong> : taux de référence de la Banque centrale européenne.
        </li>
        <li>
          <strong>Vols et formalités</strong> : estimations éditoriales en attendant le branchement d&apos;une source de prix
          aériens. Les formalités sont à vérifier sur France Diplomatie.
        </li>
      </ul>
      <p>Si une source est indisponible, la dernière valeur connue est conservée avec sa date d&apos;origine.</p>

      <h2>Sources et fiabilité</h2>
      <p>
        Chaque coût de référence possède une source, une période de validité, une date de mise à jour et un niveau de
        fiabilité. Ce niveau est <strong>bon</strong> avec au moins 5 relevés de moins de 3 mois, <strong>moyen</strong> avec
        au moins 2 relevés de moins de 6 mois, et <strong>faible</strong> sinon. Une estimation affiche le niveau le plus faible et la date la plus ancienne des données utilisées. Les tarifs
        aériens, très volatils, sont considérés comme peu fiables tant qu&apos;ils ne proviennent pas d&apos;une source tarifaire en
        temps réel.
      </p>
        </div>
      </div>
    </article>
  );
}
