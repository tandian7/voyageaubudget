"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Menu mobile : un <details> natif (fonctionne sans JS), refermé à chaque navigation. */
export function MobileMenu({ links }: { links: readonly { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  return (
    <details ref={ref} className="mobile-menu md:hidden">
      <summary className="grid size-10 cursor-pointer place-items-center rounded-full ring-1 ring-forest/20 transition hover:bg-sage/70" aria-label="Ouvrir le menu">
        <svg viewBox="0 0 24 24" className="menu-open size-5 text-forest" aria-hidden>
          <path d="M4 8h16M4 16h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 24 24" className="menu-close size-5 text-forest" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </summary>
      <div className="absolute inset-x-0 top-16 border-b border-line bg-cream px-5 pt-2 pb-6 shadow-[0_24px_40px_-30px_rgb(23_63_53/0.5)]">
        <ul className="divide-y divide-line">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => ref.current && (ref.current.open = false)}
                className="flex items-center justify-between py-4 font-display text-2xl text-forest"
              >
                {l.label}
                <span aria-hidden className="text-coral-ink">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#recherche" onClick={() => ref.current && (ref.current.open = false)} className="btn-primary mt-4 w-full">
          Calculer mon budget
        </Link>
      </div>
    </details>
  );
}
