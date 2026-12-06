import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "mentions-legales/" },
};

export default function LegalNoticePage() {
  return (
    <article className="max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Mentions légales</h1>

      <h2 className="text-xl font-semibold">Éditeur</h2>
      <p>
        Le site {SITE_NAME} ({SITE_URL}) est édité à titre non professionnel par un particulier qui, conformément à
        l&apos;article 6, III, 2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique, a
        choisi de préserver son anonymat. Ses coordonnées ont été communiquées à l&apos;hébergeur.
      </p>
      {CONTACT_EMAIL && (
        <p>
          Contact : <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-700 underline">{CONTACT_EMAIL}</a>
        </p>
      )}

      <h2 className="text-xl font-semibold">Hébergeur</h2>
      <p>
        GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis —{" "}
        <a href="https://support.github.com/contact" className="text-brand-700 underline">support.github.com/contact</a>.
      </p>

      <h2 className="text-xl font-semibold">Nature des informations</h2>
      <p>
        Les budgets affichés sont des <strong>estimations indicatives</strong> établies à partir d&apos;hypothèses décrites
        dans la <Link href="/methodologie" className="text-brand-700 underline">méthodologie</Link>. Ils ne constituent ni une
        offre, ni un devis, ni un tarif réservable. Les prix réels varient selon les dates, la disponibilité et les
        prestataires. Les informations sur les formalités d&apos;entrée sont données à titre indicatif : vérifiez-les sur
        le site France Diplomatie avant tout départ.
      </p>

      <h2 className="text-xl font-semibold">Propriété intellectuelle</h2>
      <p>
        Les textes, la structure et le code du site sont la propriété de l&apos;éditeur, sauf mention contraire. Toute
        reproduction substantielle sans autorisation est interdite.
      </p>

      <h2 className="text-xl font-semibold">Données personnelles</h2>
      <p>
        Voir la <Link href="/confidentialite" className="text-brand-700 underline">politique de confidentialité</Link>.
      </p>
    </article>
  );
}
