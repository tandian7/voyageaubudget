# VoyageAuBudget

MVP de la plateforme décrite dans [Projets.md](Projets.md) : découvrir où partir selon son budget.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # tests Vitest du moteur (calculateur, recherche, pages SEO)
npm run typecheck
npm run build
```

Le site est exporté en statique (`out/`) et déployé sur GitHub Pages par `.github/workflows/deploy.yml` à chaque push sur `main` :
https://lansanacisse.github.io/voyageaubudget/

Variables de build : `NEXT_PUBLIC_BASE_PATH` (sous-dossier, `/voyageaubudget` sur GitHub Pages, vide en local) et `NEXT_PUBLIC_SITE_URL` (URL publique, utilisée pour le sitemap et les URL canoniques).

## Organisation

| Dossier | Rôle |
|---|---|
| `src/domain/` | Moteur pur et testé : `estimateTripBudget` (calculateur), `searchDestinations` (recherche par budget), `seo.ts` (pages « Où partir avec X € ? ») |
| `src/data/` | Données de destinations et `DestinationRepository` (en mémoire pour l'instant, remplaçable par Prisma/PostgreSQL) |
| `src/lib/` | Lecture des paramètres d'URL, constantes du site |
| `src/app/` | Pages Next.js : accueil, `/recherche`, `/destinations`, `/destination/[slug]`, `/ou-partir-avec-…`, `/methodologie`, sitemap, robots |

## Données

Les coûts de `src/data/destinations.ts` sont des **estimations éditoriales indicatives** (fiabilité « faible » pour les vols, « moyenne » ailleurs).
Chaque estimation porte une valeur, une devise, une période de validité, une source, une date de mise à jour et un niveau de fiabilité.
Elles doivent être vérifiées et sourcées avant le lancement public.

## Hors périmètre de ce MVP

Comparateur de destinations, itinéraires multi-étapes, affiliation et publicité, comptes utilisateurs, base PostgreSQL/Prisma.
