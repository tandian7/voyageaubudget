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
https://tandian7.github.io/voyageaubudget/

Variables de build : `NEXT_PUBLIC_BASE_PATH` (sous-dossier, `/voyageaubudget` sur GitHub Pages, vide en local) et `NEXT_PUBLIC_SITE_URL` (URL publique, utilisée pour le sitemap et les URL canoniques).

## Identité visuelle

Direction « Modern Editorial × Playful Minimalism ». Les jetons (couleurs, polices, rayons) sont définis une seule fois dans `src/app/globals.css` ; les briques de marque (logo, en-tête, pied de page, icônes, illustrations) sont dans `src/components/brand/`.

- **Police** : Inter Tight pour tout le site (titres en graisse 500 et interlettrage serré), auto-hébergée dans `src/fonts/` (licence SIL OFL).
- **Photos** : déposez une image dans `public/photos/` et déclarez-la dans `src/data/photos.ts` ; sans photo, chaque destination affiche une illustration générée.
- **Ko-fi** : variable `NEXT_PUBLIC_KOFI_URL` (variable de dépôt `KOFI_URL` sur GitHub) ; le lien est masqué si elle est vide.

## Organisation

| Dossier | Rôle |
|---|---|
| `src/domain/` | Moteur pur et testé : `estimateTripBudget` (calculateur), `searchDestinations` (recherche par budget), `seo.ts` (pages « Où partir avec X € ? ») |
| `src/data/` | Données de destinations et `DestinationRepository` (en mémoire pour l'instant, remplaçable par Prisma/PostgreSQL) |
| `src/lib/` | Lecture des paramètres d'URL, constantes du site |
| `src/app/` | Pages Next.js : accueil, `/recherche`, `/destinations`, `/destination/[slug]`, `/ou-partir-avec-…`, `/methodologie`, sitemap, robots |

## Données

**Mise à jour automatique** : `npm run data:update` (lancé chaque mois par `.github/workflows/update-data.yml`) récupère les taux BCE, le niveau des prix de la Banque mondiale et les prix d'hébergement Inside Airbnb (CC BY 4.0), puis écrit `src/data/generated/costs.json`, qui remplace les valeurs éditoriales correspondantes. Connecteurs isolés dans `src/data/sources/`, agrégation (médiane, centiles, fiabilité) testée dans `src/data/summarize.ts`.

Les coûts restants de `src/data/destinations.ts` (vols, formalités) sont des **estimations éditoriales indicatives** (fiabilité « faible » pour les vols, « moyenne » ailleurs).
Chaque estimation porte une valeur, une devise, une période de validité, une source, une date de mise à jour et un niveau de fiabilité.
Elles doivent être vérifiées et sourcées avant le lancement public.

## Hors périmètre de ce MVP

Comparateur de destinations, itinéraires multi-étapes, affiliation et publicité, comptes utilisateurs, base PostgreSQL/Prisma.
