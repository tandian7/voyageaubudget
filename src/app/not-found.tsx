import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-3 text-center">
      <h1 className="text-2xl font-bold">Page introuvable</h1>
      <Link href="/" className="text-brand-700 underline">Revenir à l&apos;accueil</Link>
    </div>
  );
}
