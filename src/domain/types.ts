/** Niveau de fiabilité d'une estimation tarifaire. */
export type Reliability = "faible" | "moyenne" | "bonne";

/**
 * Une estimation de coût historisable : valeur, devise, période de validité,
 * source, date de mise à jour et niveau de fiabilité.
 */
export interface Estimate {
  value: number;
  currency: "EUR";
  validFrom: string; // ISO date
  validUntil: string; // ISO date
  source: string;
  updatedAt: string; // ISO date
  reliability: Reliability;
}

export type Comfort = "economique" | "standard" | "confort";
export type TripType = "culture" | "plage" | "nature" | "ville" | "aventure";
export type Origin = "paris" | "lyon" | "marseille";

export interface DestinationCosts {
  /** Vol aller-retour par personne, classe économique, par ville de départ. */
  flight: Record<Origin, Estimate>;
  /** Nuit d'hébergement pour une chambre double. */
  accommodationPerNight: Record<Comfort, Estimate>;
  /** Repas d'une journée, par personne. */
  mealsPerDay: Record<Comfort, Estimate>;
  /** Transport local par jour et par personne. */
  localTransportPerDay: Estimate;
  /** Activités et entrées par jour et par personne. */
  activitiesPerDay: Estimate;
  /** Une excursion à la journée, par personne. */
  excursion: Estimate;
  /** Visa, taxes d'entrée, documents, par personne. */
  formalities: Estimate;
}

export interface Destination {
  slug: string;
  name: string;
  country: string;
  region: string;
  summary: string;
  tripTypes: TripType[];
  localCurrency: string;
  flightDurationHours: number;
  entryRequirements: string;
  climate: string;
  /** Mois recommandés, 1 = janvier. */
  bestMonths: number[];
  highlights: string[];
  tips: string[];
  similar: string[];
  costs: DestinationCosts;
}

export interface TripParams {
  origin: Origin;
  days: number;
  travellers: number;
  comfort: Comfort;
}

export type ExpenseCategory =
  | "transport-aerien"
  | "hebergement"
  | "restauration"
  | "transport-local"
  | "activites"
  | "excursions"
  | "assurance"
  | "formalites"
  | "divers"
  | "imprevus";

export interface ExpenseLine {
  category: ExpenseCategory;
  label: string;
  amount: number;
  phase: "avant" | "pendant";
}

export interface BudgetEstimate {
  lines: ExpenseLine[];
  total: number;
  perPerson: number;
  perDay: number;
  beforeTrip: number;
  duringTrip: number;
  reliability: Reliability;
  /** Date de mise à jour la plus ancienne parmi les estimations utilisées. */
  updatedAt: string;
}

export type Feasibility = "compatible" | "serre" | "depassement";
