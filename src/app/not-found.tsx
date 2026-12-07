import Link from "next/link";
import { DestinationArt } from "@/components/brand/DestinationArt";

export default function NotFound() {
  return (
    <section className="shell grid items-center gap-10 py-16 md:grid-cols-2">
      <div className="space-y-5">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="text-5xl leading-[0.98] sm:text-6xl">
          Page introuvable. <em className="text-coral-ink">Même avec une carte.</em>
        </h1>
        <p className="text-lg text-muted">Cette adresse ne mène nulle part, mais votre prochain voyage n&apos;est pas loin.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Revenir à l&apos;accueil</Link>
          <Link href="/destinations" className="btn-ghost">Voir les destinations</Link>
        </div>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-full ring-1 ring-line">
        <DestinationArt slug="perdu" tripTypes={["aventure"]} className="absolute inset-0 size-full" flightPath />
      </div>
    </section>
  );
}
