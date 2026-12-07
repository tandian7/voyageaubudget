/** Briques de mise en page éditoriale partagées par toutes les pages. */

export function SectionHeading({
  num,
  eyebrow,
  title,
  intro,
  action,
  tone = "light",
  as: Tag = "h2",
}: {
  num?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}) {
  const dark = tone === "dark";
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <div className="max-w-3xl space-y-4">
        {(num || eyebrow) && (
          <p className={`eyebrow ${dark ? "text-sage/80" : ""}`}>
            {num && <span className={`eyebrow-num ${dark ? "text-coral-soft" : ""}`}>{num}</span>}
            {num && <span aria-hidden className={`h-px w-8 ${dark ? "bg-sage/40" : "bg-ink/25"}`} />}
            {eyebrow}
          </p>
        )}
        <Tag className={`text-4xl leading-[1.02] sm:text-5xl ${dark ? "text-cream" : ""}`}>{title}</Tag>
        {intro && <div className={`max-w-2xl text-lg ${dark ? "text-sage" : "text-muted"}`}>{intro}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** En-tête des pages intérieures : fil d'Ariane, grand titre, chapô. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="shell pt-12 pb-10 sm:pt-16">
      <div className="rise max-w-4xl space-y-5">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <div className="max-w-2xl text-lg text-muted sm:text-xl">{intro}</div>}
      </div>
      {children}
    </header>
  );
}

/** Tampon façon passeport, pour les annotations ludiques. */
export function Stamp({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex flex-col items-center justify-center rounded-full border-2 border-dashed border-coral-ink/70 bg-cream/90 px-4 py-3 text-center font-display leading-tight text-coral-ink shadow-sm ${className}`}
    >
      {children}
    </span>
  );
}
