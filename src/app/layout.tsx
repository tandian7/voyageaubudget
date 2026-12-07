import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/Analytics";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { GOATCOUNTER_CODE, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

/* Inter Tight, auto-hébergée (licence SIL OFL, voir src/fonts) : aucune requête vers un service tiers. */
const sans = localFont({
  src: [
    { path: "../fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/inter-tight-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: `${SITE_NAME} : où partir selon votre budget`, template: `%s | ${SITE_NAME}` },
  description: `${SITE_TAGLINE} Estimation détaillée du coût de votre voyage : vol, hébergement, repas, activités.`,
  openGraph: { siteName: SITE_NAME, locale: "fr_FR", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#F6F2E9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={sans.variable}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {GOATCOUNTER_CODE && <Analytics code={GOATCOUNTER_CODE} />}
      </body>
    </html>
  );
}
