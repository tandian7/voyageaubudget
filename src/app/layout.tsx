import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/Analytics";
import { SiteFooter } from "@/components/brand/SiteFooter";
import { SiteHeader } from "@/components/brand/SiteHeader";
import { GOATCOUNTER_CODE, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

/* Polices auto-hébergées (licence SIL OFL, voir src/fonts) : aucune requête vers un service tiers. */
const display = localFont({
  src: [
    { path: "../fonts/dm-serif-display-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/dm-serif-display-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-dm-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const sans = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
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
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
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
