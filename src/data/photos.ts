/**
 * Photographies des destinations.
 *
 * Déposez l'image dans `public/photos/` (format paysage, ~1600 px de large, WebP ou JPEG
 * compressé) puis déclarez-la ici avec son crédit. Tant qu'une destination n'a pas de
 * photo, le site affiche son illustration éditoriale (voir DestinationVisual).
 *
 * Exemple :
 *   portugal: { src: "/photos/portugal.webp", alt: "Tramway jaune dans une rue de Lisbonne", credit: "Photo : Prénom Nom / Unsplash" },
 */
export interface DestinationPhoto {
  /** Chemin depuis `public/`, commençant par « / ». */
  src: string;
  alt: string;
  credit: string;
}

export const DESTINATION_PHOTOS: Partial<Record<string, DestinationPhoto>> = {};

/** Photo de la page d'accueil ; vide = illustration. */
export const HERO_PHOTO: DestinationPhoto | undefined = undefined;
