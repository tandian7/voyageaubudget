import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/Editorial";
import { CONTACT_EMAIL, GOATCOUNTER_CODE, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "confidentialite/" },
};

export default function PrivacyPage() {
  return (
    <article>
      <PageHeader eyebrow={<>Informations <span aria-hidden>/</span> Confidentialité</>} title={"Politique de confidentialité"} />
      <div className="shell">
        <div className="prose-editorial">
      <p>
        {SITE_NAME} ne demande aucune inscription et ne collecte aucune donnée permettant de vous identifier. Les critères
        saisis dans le formulaire de recherche (budget, durée, nombre de voyageurs…) sont traités uniquement dans votre
        navigateur et ne sont pas enregistrés par l&apos;éditeur.
      </p>

      <h2>Cookies</h2>
      <p>Le site ne dépose aucun cookie, ni publicitaire ni de mesure d&apos;audience.</p>

      <h2>Mesure d&apos;audience</h2>
      {GOATCOUNTER_CODE ? (
        <p>
          Pour connaître la fréquentation des pages, le site utilise{" "}
          <a href="https://www.goatcounter.com">GoatCounter</a>, un outil de
          statistiques sans cookies. Il enregistre la page consultée, la page de provenance, la taille d&apos;écran, le
          navigateur et le pays déduit de l&apos;adresse IP, sans conserver cette adresse ni suivre les visiteurs d&apos;un
          site à l&apos;autre. Ces statistiques sont anonymes et agrégées.
        </p>
      ) : (
        <p>Le site n&apos;utilise actuellement aucun outil de mesure d&apos;audience.</p>
      )}

      <h2>Hébergement</h2>
      <p>
        Le site est hébergé par GitHub Pages (GitHub, Inc., États-Unis), qui peut enregistrer l&apos;adresse IP des
        visiteurs dans ses journaux techniques à des fins de sécurité, conformément à sa propre politique de confidentialité.
      </p>

      <h2>Vos droits</h2>
      <p>
        Conformément au RGPD, vous pouvez exercer vos droits d&apos;accès, de rectification et d&apos;effacement
        {CONTACT_EMAIL ? (
          <>
            {" "}en écrivant à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </>
        ) : null}
        , et introduire une réclamation auprès de la CNIL (www.cnil.fr).
      </p>
        </div>
      </div>
    </article>
  );
}
