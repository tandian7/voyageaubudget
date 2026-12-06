const NBSP = "\u00a0";

/** Formate un montant en euros à la française : « 1 500 € » (espaces insécables). */
export function formatEuros(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  const digits = Math.abs(Math.round(amount)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return `${sign}${digits}${NBSP}€`;
}
