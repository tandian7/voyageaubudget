export const SITE_NAME = "VoyageAuBudget";
/** Chemin de base du site (sous-dossier GitHub Pages), vide en local. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** URL publique complète, base path inclus. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `http://localhost:3000${BASE_PATH}`;
export const SITE_TAGLINE = "Découvrez où partir selon votre budget.";
