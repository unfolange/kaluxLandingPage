export { formatCop } from "@/lib/agro";

/** 57.8 -> "+57,8 %"-style label in Spanish notation, with a true minus sign. */
export function formatPct(v: number, digits = 0): string {
  const abs = Math.abs(v).toFixed(digits).replace(".", ",");
  if (Number(abs.replace(",", ".")) === 0) return "0%";
  return `${v > 0 ? "+" : "−"}${abs}%`;
}

/** 0.7 -> "0,70×" */
export function formatRatio(v: number): string {
  return `${v.toFixed(2).replace(".", ",")}×`;
}

/**
 * Diverging fill: teal for below-baseline (cheaper), mango for above (dearer),
 * a neutral grey at zero. The two poles pass the CVD checks of the dataviz
 * validator on the agro surface (ΔE 13.6 worst case, protan).
 */
export function divergingFill(v: number, cap = 60): string {
  const t = Math.min(Math.abs(v) / cap, 1);
  const pole = v < 0 ? "var(--cheap)" : "var(--dear)";
  return `color-mix(in oklab, ${pole} ${Math.round(t * 100)}%, var(--mid))`;
}

const MONTHS_SHORT = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

export function isoToMs(iso: string): number {
  return Date.parse(`${iso.length === 7 ? `${iso}-01` : iso}T00:00:00Z`);
}

/** "2026-11-27" -> "27 nov 2026"; "2026-11" -> "nov 2026" */
export function formatDate(iso: string): string {
  const d = new Date(isoToMs(iso));
  const m = MONTHS_SHORT[d.getUTCMonth()];
  return iso.length === 7 ? `${m} ${d.getUTCFullYear()}` : `${d.getUTCDate()} ${m} ${d.getUTCFullYear()}`;
}

export function monthShort(iso: string): string {
  return MONTHS_SHORT[new Date(isoToMs(iso)).getUTCMonth()];
}
