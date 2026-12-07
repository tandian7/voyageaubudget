import Link from "next/link";
import { BUDGET_PAGE_AMOUNTS, budgetPageSlug } from "@/domain/seo";
import { formatEuros } from "@/domain/format";
import { KOFI_URL, SITE_NAME, SITE_SIGNATURE } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-forest text-sage">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-5">
          <Link href="/" aria-label={`${SITE_NAME}, accueil`}>
            <Logo tone="cream" />
          </Link>
          <p className="max-w-sm font-display text-4xl leading-[1.05] text-cream sm:text-5xl">{SITE_SIGNATURE}</p>
          {KOFI_URL && (
            <a href={KOFI_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <span aria-hidden>☕</span> Soutenir sur Ko-fi
            </a>
          )}
        </div>

        <nav aria-label="Explorer" className="space-y-3 text-sm">
          <p className="eyebrow text-sage/80">Explorer</p>
          <ul className="space-y-2">
            <li><Link href="/destinations" className="hover:text-cream">Toutes les destinations</Link></li>
            <li><Link href="/inspirations" className="hover:text-cream">Inspirations par budget et saison</Link></li>
            <li><Link href="/#outils" className="hover:text-cream">Outils de budget</Link></li>
            <li><Link href="/methodologie" className="hover:text-cream">Méthodologie des estimations</Link></li>
          </ul>
        </nav>

        <nav aria-label="Où partir avec…" className="space-y-3 text-sm">
          <p className="eyebrow text-sage/80">Où partir avec…</p>
          <ul className="grid grid-cols-2 gap-2">
            {BUDGET_PAGE_AMOUNTS.map((budget) => (
              <li key={budget}>
                <Link href={`/${budgetPageSlug({ budget, travellers: 1 })}`} className="hover:text-cream">
                  {formatEuros(budget)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-cream/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs text-sage/85 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">
            Les montants affichés sont des <strong className="text-cream">estimations indicatives</strong>, pas des tarifs
            réservables. Ils reposent sur des hypothèses explicites détaillées dans la{" "}
            <Link href="/methodologie" className="underline underline-offset-2 hover:text-cream">méthodologie</Link>.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>© {year} {SITE_NAME}</span>
            <Link href="/mentions-legales" className="hover:text-cream">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-cream">Confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
