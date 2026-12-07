/**
 * Logo VoyageAuBudget : un soleil-pièce traversé par une trajectoire de vol en
 * pointillés, suivi du nom en DM Serif Display.
 */
export function LogoMark({ className = "size-8", tone = "forest" }: { className?: string; tone?: "forest" | "cream" }) {
  const ink = tone === "forest" ? "#173F35" : "#F6F2E9";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden focusable="false">
      <circle cx="20" cy="20" r="13" fill="#E87950" />
      <circle cx="20" cy="20" r="8.5" fill="none" stroke={ink} strokeWidth="1.6" opacity="0.9" />
      <path d="M3 30C11 13 27 9 37 11" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeDasharray="0.5 4.2" />
      <path d="M33.6 8.4l4.1 2.6-4.6 1.6z" fill={ink} />
    </svg>
  );
}

export function Logo({ tone = "forest" }: { tone?: "forest" | "cream" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark tone={tone} />
      <span className={`font-display text-[1.35rem] leading-none tracking-tight ${tone === "forest" ? "text-forest" : "text-cream"}`}>
        Voyage<span className={`italic ${tone === "forest" ? "text-coral-ink" : "text-coral-soft"}`}>au</span>Budget
      </span>
    </span>
  );
}
