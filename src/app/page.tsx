import Link from "next/link";
import { DestinationVisual } from "@/components/brand/DestinationVisual";
import { ArrowIcon, CalculatorIcon, CompareIcon, CompassIcon, PieIcon } from "@/components/brand/Icons";
import { BudgetIdeaCard } from "@/components/BudgetIdeaCard";
import { DestinationCard } from "@/components/DestinationCard";
import { SearchForm } from "@/components/SearchForm";
import { SeasonGrid } from "@/components/SeasonGrid";
import { SectionHeading, Stamp } from "@/components/ui/Editorial";
import { destinationRepository } from "@/data/repository";
import { estimateTripBudget } from "@/domain/budget";
import { budgetInspiration } from "@/domain/editorial";
import { formatEuros } from "@/domain/format";
import { DEFAULT_CRITERIA, REFERENCE_TRIP } from "@/lib/trip-query";

/** Sélection « à la une » : une destination par grande région, la première en grand format. */
const FEATURED = ["portugal", "maroc", "japon", "grece", "vietnam", "mexique"];
const HERO_DESTINATION = "portugal";
const INSPIRATION_BUDGETS = [300, 500, 1000];

export default async function HomePage() {
  const destinations = await destinationRepository.list();
  const withEstimates = destinations.map((d) => ({ d, est: estimateTripBudget(d, REFERENCE_TRIP) }));
  const featured = [
    ...FEATURED.map((slug) => withEstimates.find((x) => x.d.slug === slug)).filter((x) => x !== undefined),
    ...withEstimates.filter((x) => !FEATURED.includes(x.d.slug)),
  ].slice(0, 6);
  const hero = withEstimates.find((x) => x.d.slug === HERO_DESTINATION) ?? withEstimates[0];
  const ideas = INSPIRATION_BUDGETS.map((b) => budgetInspiration(destinations, b));
  const lineCount = hero.est.lines.length;
  // Repère « dès » : la semaine la moins chère en confort économique, solo, départ de Paris.
  const cheapestWeek = Math.min(...destinations.map((d) => estimateTripBudget(d, { ...REFERENCE_TRIP, comfort: "economique" }).total));

  return (
    <>
      {/* ——— Hero ——— */}
      <section className="shell pt-10 sm:pt-14 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="rise space-y-7">
            <p className="eyebrow">
              <span aria-hidden className="h-px w-8 bg-ink/25" />
              Magazine & outil de budget voyage
            </p>
            <h1 className="text-[3.25rem] leading-[0.95] sm:text-7xl lg:text-[5.5rem]">
              Le voyage qui correspond à <em className="brush text-coral-ink">votre budget.</em>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Découvrez où partir, combien prévoir et comment profiter pleinement de votre prochain voyage sans dépasser votre
              budget.
            </p>
            <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div>
                <dt className="text-muted">Destinations</dt>
                <dd className="figure text-2xl text-forest">{destinations.length}</dd>
              </div>
              <div>
                <dt className="text-muted">Postes de dépenses</dt>
                <dd className="figure text-2xl text-forest">{lineCount}</dd>
              </div>
              <div>
                <dt className="text-muted">Une semaine dès</dt>
                <dd className="figure text-2xl text-forest">{formatEuros(cheapestWeek)}</dd>
              </div>
            </dl>
          </div>

          <figure className="rise-2 relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] ring-1 ring-line">
              <DestinationVisual destination={hero.d} className="absolute inset-0 size-full" priority flightPath />
            </div>
            <Stamp className="absolute -bottom-6 -left-4 size-32 rotate-[-8deg] sm:-left-8 sm:size-36">
              <span className="text-[0.65rem] font-sans font-bold tracking-[0.2em] uppercase">{hero.d.name}</span>
              <span className="figure font-display text-2xl font-normal sm:text-3xl">{formatEuros(hero.est.total)}</span>
              <span className="text-xs">7 jours · solo</span>
            </Stamp>
            <figcaption className="annotation absolute -top-2 right-0 max-w-[11rem] rotate-[4deg] text-right text-base leading-snug sm:-right-4">
              vol, logement, repas &amp; activités compris
              <svg viewBox="0 0 60 40" className="ml-auto h-8 w-12 text-coral-ink" aria-hidden>
                <path d="M50 4C48 22 34 32 10 34M10 34l8-7M10 34l9 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </figcaption>
          </figure>
        </div>

        <div id="recherche" className="rise-3 relative z-10 mt-16 lg:mt-14">
          <SearchForm initial={DEFAULT_CRITERIA} destinations={destinations.map((d) => ({ slug: d.slug, name: d.name }))} />
        </div>
      </section>

      {/* ——— Destinations ——— */}
      <section id="destinations" className="shell mt-28 space-y-10">
        <SectionHeading
          num="01"
          eyebrow="Destinations à la une"
          title={<>Partir loin, ou tout près. <span className="text-coral-ink italic">Toujours au juste prix.</span></>}
          intro="Budget estimé pour une semaine en solo, confort standard, au départ de Paris."
          action={<Link href="/destinations" className="btn-ghost">Les {destinations.length} destinations <ArrowIcon className="size-4" /></Link>}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ d, est }, i) => (
            <li key={d.slug} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
              <DestinationCard destination={d} estimate={est} feature={i === 0} />
            </li>
          ))}
        </ul>
      </section>

      {/* ——— Inspirations ——— */}
      <section id="inspirations" className="shell mt-28 space-y-10">
        <SectionHeading
          num="02"
          eyebrow="Inspirations"
          title="Où partir avec…"
          intro="Des idées calculées à partir de nos estimations : départ de Paris, en solo, confort économique."
          action={<Link href="/inspirations" className="btn-ghost">Toutes les idées <ArrowIcon className="size-4" /></Link>}
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {ideas.map((idea, i) => (
            <li key={idea.budget}>
              <BudgetIdeaCard idea={idea} tone={(["sage", "paper", "coral"] as const)[i % 3]} />
            </li>
          ))}
        </ul>
        <SeasonGrid destinations={destinations} />
      </section>

      {/* ——— Outils ——— */}
      <section id="outils" className="mt-28 bg-forest py-20 text-sage sm:py-24">
        <div className="shell space-y-12">
          <SectionHeading
            num="03"
            tone="dark"
            eyebrow="Outils"
            title={<>Vos comptes de voyage, <span className="text-coral-soft italic">sans tableur.</span></>}
            intro="Des outils simples, gratuits et sans inscription pour préparer votre budget avant de réserver."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ToolCard
              icon={<CompassIcon className="size-6" />}
              title="Recherche par budget"
              text="Indiquez votre budget : nous classons les destinations qui le respectent."
              href="/#recherche"
              cta="Lancer une recherche"
            />
            <ToolCard
              icon={<CalculatorIcon className="size-6" />}
              title="Calculateur de séjour"
              text="Durée, voyageurs, ville de départ, confort : l'estimation se met à jour en direct."
              href={`/destination/${hero.d.slug}#calculateur`}
              cta={`Essayer avec ${hero.d.name}`}
            />
            <ToolCard
              icon={<PieIcon className="size-6" />}
              title="Répartition des dépenses"
              text={`Vol, hébergement, repas, assurance, imprévus : ${lineCount} postes détaillés, avant et pendant le séjour.`}
              href={`/destination/${hero.d.slug}#calculateur`}
              cta="Voir un exemple"
            />
            <ToolCard
              icon={<CompareIcon className="size-6" />}
              title="Comparaison des destinations"
              text="Toutes les destinations côte à côte : budget total, coût par jour, temps de vol."
              href="/destinations#comparer"
              cta="Comparer"
            />
          </ul>
        </div>
      </section>

      {/* ——— Transparence ——— */}
      <section className="shell mt-24">
        <div className="grid gap-8 border-y border-line py-12 md:grid-cols-[auto_1fr_auto] md:items-center">
          <p className="font-display text-6xl leading-none text-coral-ink" aria-hidden>“</p>
          <div className="space-y-2">
            <p className="font-display text-3xl leading-tight text-forest sm:text-4xl">Des estimations, pas des promesses.</p>
            <p className="max-w-2xl text-muted">
              Chaque montant indique sa source, sa date de mise à jour et son niveau de fiabilité. Nos hypothèses de calcul
              sont publiques.
            </p>
          </div>
          <Link href="/methodologie" className="link">Lire la méthodologie</Link>
        </div>
      </section>
    </>
  );
}

function ToolCard({ icon, title, text, href, cta }: { icon: React.ReactNode; title: string; text: string; href: string; cta: string }) {
  return (
    <li>
      <Link href={href} className="group flex h-full flex-col gap-4 rounded-[var(--radius-card)] bg-forest-soft/60 p-6 ring-1 ring-cream/10 transition duration-300 hover:-translate-y-0.5 hover:bg-forest-soft">
        <span className="grid size-12 place-items-center rounded-full bg-coral text-ink">{icon}</span>
        <h3 className="text-2xl text-cream">{title}</h3>
        <p className="text-sm leading-relaxed text-sage">{text}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-cream transition-all group-hover:gap-2.5">
          {cta} <ArrowIcon className="size-4 text-coral-soft" />
        </span>
      </Link>
    </li>
  );
}
