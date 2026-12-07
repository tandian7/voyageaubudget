import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export const NAV_LINKS = [
  { href: "/destinations", label: "Destinations" },
  { href: "/inspirations", label: "Inspirations" },
  { href: "/methodologie", label: "Guides" },
  { href: "/#outils", label: "Outils" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur-md supports-[backdrop-filter]:bg-cream/70">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">
        Aller au contenu
      </a>
      <nav aria-label="Navigation principale" className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="VoyageAuBudget, accueil" className="shrink-0">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/80 transition hover:bg-sage/70 hover:text-forest">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link href="/#recherche" className="btn-ghost hidden px-4 py-2 sm:inline-flex">
            Calculer mon budget
          </Link>
          <MobileMenu links={NAV_LINKS} />
        </div>
      </nav>
    </header>
  );
}
