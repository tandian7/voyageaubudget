/**
 * Correspondance entre nos destinations et les sources de données automatiques.
 */
export interface DestinationSourceConfig {
  /** Code pays ISO 3166-1 alpha-3 (Banque mondiale). */
  iso3: string;
  /** Ville couverte par Inside Airbnb : pays et ville tels qu'ils apparaissent dans les URL de téléchargement. */
  insideAirbnb?: { country: string; city: string; label: string; currency: string };
}

export const DESTINATION_SOURCES: Record<string, DestinationSourceConfig> = {
  maroc: { iso3: "MAR" },
  portugal: { iso3: "PRT", insideAirbnb: { country: "portugal", city: "lisbon", label: "Lisbonne", currency: "EUR" } },
  turquie: { iso3: "TUR", insideAirbnb: { country: "turkey", city: "istanbul", label: "Istanbul", currency: "TRY" } },
  espagne: { iso3: "ESP", insideAirbnb: { country: "spain", city: "sevilla", label: "Séville", currency: "EUR" } },
  italie: { iso3: "ITA", insideAirbnb: { country: "italy", city: "rome", label: "Rome", currency: "EUR" } },
  grece: { iso3: "GRC", insideAirbnb: { country: "greece", city: "athens", label: "Athènes", currency: "EUR" } },
  croatie: { iso3: "HRV" },
  thailande: { iso3: "THA", insideAirbnb: { country: "thailand", city: "bangkok", label: "Bangkok", currency: "THB" } },
  vietnam: { iso3: "VNM" },
  japon: { iso3: "JPN", insideAirbnb: { country: "japan", city: "tokyo", label: "Tokyo", currency: "JPY" } },
  mexique: { iso3: "MEX", insideAirbnb: { country: "mexico", city: "mexico-city", label: "Mexico", currency: "MXN" } },
  senegal: { iso3: "SEN" },
};

/**
 * Panier de référence en France (hypothèse éditoriale, en euros), converti pour
 * chaque pays avec son niveau de prix relatif mesuré par la Banque mondiale.
 */
export const FRANCE_BASKET = {
  mealsPerDay: { economique: 28, standard: 48, confort: 90 },
  accommodationPerNight: { economique: 70, standard: 110, confort: 200 },
  localTransportPerDay: 8,
  activitiesPerDay: 16,
  excursion: 75,
} as const;
