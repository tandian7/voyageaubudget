export const SITE_NAME = "VoyageAuBudget";
/** Chemin de base du site (sous-dossier GitHub Pages), vide en local. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** URL publique complète, base path inclus. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `http://localhost:3000${BASE_PATH}`;
export const SITE_TAGLINE = "Découvrez où partir selon votre budget.";
/** Adresse de contact publiée dans les mentions légales. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
/** Code du site GoatCounter (mesure d'audience sans cookies) ; vide = désactivée. */
export const GOATCOUNTER_CODE = process.env.NEXT_PUBLIC_GOATCOUNTER_CODE ?? "";
/** Signature de marque, reprise dans le pied de page. */
export const SITE_SIGNATURE = "Voyager mieux. Dépenser juste.";
/** Page Ko-fi pour soutenir le site ; vide = lien masqué. */
export const KOFI_URL = process.env.NEXT_PUBLIC_KOFI_URL ?? "";
