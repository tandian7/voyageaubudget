import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@/components/Analytics";
import { GOATCOUNTER_CODE, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: `${SITE_NAME} : où partir selon votre budget`, template: `%s | ${SITE_NAME}` },
  description: `${SITE_TAGLINE} Estimation détaillée du coût de votre voyage : vol, hébergement, repas, activités.`,
  openGraph: { siteName: SITE_NAME, locale: "fr_FR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-stone-200 bg-white">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="text-lg font-bold text-brand-700">
              Voyage<span className="text-sun">Au</span>Budget
            </Link>
            <div className="flex gap-4 text-sm font-medium text-stone-600">
              <Link href="/destinations" className="hover:text-brand-600">Destinations</Link>
              <Link href="/ou-partir-avec-1000-euros" className="hover:text-brand-600">Où partir avec 1 000 € ?</Link>
              <Link href="/methodologie" className="hover:text-brand-600">Méthodologie</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-stone-200 bg-white text-sm text-stone-500">
          <div className="mx-auto max-w-5xl space-y-2 px-4 py-6">
            <p>
              Les montants affichés sont des <strong>estimations indicatives</strong>, pas des tarifs réservables.
              Ils reposent sur des hypothèses explicites détaillées dans la{" "}
              <Link href="/methodologie" className="underline">méthodologie</Link>.
            </p>
            <p className="flex flex-wrap gap-x-4">
              <span>© {new Date().getFullYear()} {SITE_NAME}</span>
              <Link href="/mentions-legales" className="underline">Mentions légales</Link>
              <Link href="/confidentialite" className="underline">Confidentialité</Link>
            </p>
          </div>
        </footer>
        {GOATCOUNTER_CODE && <Analytics code={GOATCOUNTER_CODE} />}
      </body>
    </html>
  );
}
