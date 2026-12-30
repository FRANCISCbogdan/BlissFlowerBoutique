import { LOW_STOCK } from "../bouquet/config.ts";

/* Reguli pentru administrarea stocului. Funcții pure, fără React. */

export const MAX_STOCK = 9999;
export const STOCK_ERROR = `Scrie un număr întreg, de la 0 la ${MAX_STOCK}.`;

export function isValidStock(stock: number): boolean {
  return Number.isInteger(stock) && stock >= 0 && stock <= MAX_STOCK;
}

/** „12” -> 12. Pentru „-3”, „2,5”, „abc” sau gol întoarce null; nu ghicim ce a vrut omul. */
export function parseStock(text: string): number | null {
  const digits = text.trim();
  return /^\d{1,4}$/.test(digits) ? Number(digits) : null;
}

/** „12”, „12,5” sau „12.50” -> bani. Calculat din cifre, ca să nu apară erori de rotunjire. */
export function parsePrice(text: string): number | null {
  const match = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const price = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return price > 0 ? price : null;
}

/** „Bujor roșu” -> „bujor-rosu”. Dacă există deja, „bujor-rosu-2”. */
export function uniqueSlug(name: string, taken: string[]): string {
  const base =
    name
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "fir";
  let slug = base;
  for (let copy = 2; taken.includes(slug); copy++) slug = `${base}-${copy}`;
  return slug;
}

export type StockFilter = "toate" | "stoc-mic" | "epuizate" | "ascunse";

export function matchesFilter(
  { stock, isActive }: { stock: number; isActive: boolean },
  filter: StockFilter,
): boolean {
  switch (filter) {
    case "toate":
      return true;
    case "stoc-mic":
      return stock > 0 && stock < LOW_STOCK;
    case "epuizate":
      return stock === 0;
    case "ascunse":
      return !isActive;
  }
}
