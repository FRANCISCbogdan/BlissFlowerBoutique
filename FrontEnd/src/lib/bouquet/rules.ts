import type { BouquetItem, StemCounts, StemKind, Wrap } from "../types/bouquet.ts";
import { LOW_STOCK, MAX_FLOWERS, MAX_GREENERY, MIN_FLOWERS } from "./config.ts";

/*
 * Regulile buchetului: stoc, limite, preț. Funcții pure, fără React: primesc date și întorc un
 * rezultat, fără să schimbe nimic. Se vor muta în backend, deci nu depind de nimic din pagină.
 */

export function countOf(counts: StemCounts, slug: string): number {
  return counts[slug] ?? 0;
}

export function totalStems(counts: StemCounts): number {
  return Object.values(counts).reduce((total, count) => total + count, 0);
}

/** Câte flori sau câte fire de verdeață sunt în buchet. */
export function countKind(counts: StemCounts, items: BouquetItem[], kind: StemKind): number {
  return items
    .filter((item) => item.kind === kind)
    .reduce((total, item) => total + countOf(counts, item.slug), 0);
}

/** Destule flori pentru ambalat și trimis. Verdeața nu se numără. */
export function hasMinimumFlowers(counts: StemCounts, items: BouquetItem[]): boolean {
  return countKind(counts, items, "floare") >= MIN_FLOWERS;
}

/** isActive decide dacă apare; stocul decide doar dacă se poate alege. */
export function onlyActive<T extends { isActive: boolean }>(options: T[]): T[] {
  return options.filter((option) => option.isActive);
}

const KIND_LIMITS: Record<StemKind, { max: number; message: string }> = {
  floare: { max: MAX_FLOWERS, message: `Flori: maximum ${MAX_FLOWERS}` },
  verdeata: { max: MAX_GREENERY, message: `Verdeață: maximum ${MAX_GREENERY}` },
};

function isFull(counts: StemCounts, items: BouquetItem[], kind: StemKind): boolean {
  return countKind(counts, items, kind) >= KIND_LIMITS[kind].max;
}

/** Florile și verdeața au limite separate: zece flori nu opresc verdeața. */
export function canAdd(counts: StemCounts, items: BouquetItem[], item: BouquetItem): boolean {
  return (
    item.isActive && countOf(counts, item.slug) < item.stock && !isFull(counts, items, item.kind)
  );
}

/** La limită întoarce aceeași compoziție, deci apăsările în plus nu au efect. */
export function addStem(counts: StemCounts, items: BouquetItem[], item: BouquetItem): StemCounts {
  if (!canAdd(counts, items, item)) return counts;
  return { ...counts, [item.slug]: countOf(counts, item.slug) + 1 };
}

export function removeStem(counts: StemCounts, item: BouquetItem): StemCounts {
  const count = countOf(counts, item.slug);
  if (count === 0) return counts;
  return { ...counts, [item.slug]: count - 1 };
}

/**
 * Aduce compoziția la ce există acum: stocul poate scădea sau o floare poate fi ascunsă
 * după ce a fost aleasă. Dacă nu e nimic de redus, întoarce același obiect.
 */
export function fitToStock(counts: StemCounts, items: BouquetItem[]): StemCounts {
  const available = new Map(items.map((item) => [item.slug, item.isActive ? item.stock : 0]));
  const fitted = Object.entries(counts).map(([slug, count]): [string, number] => [
    slug,
    Math.min(count, available.get(slug) ?? 0),
  ]);
  return fitted.some(([slug, count]) => count !== counts[slug])
    ? Object.fromEntries(fitted)
    : counts;
}

/** Ambalajul ales, dacă mai există; altfel primul disponibil. */
export function availableWrap(wraps: Wrap[], chosenId: string | undefined): Wrap | undefined {
  const available = wraps.filter((wrap) => wrap.isActive && wrap.stock > 0);
  return available.find((wrap) => wrap.id === chosenId) ?? available[0];
}

/** Ce spunem despre stoc, indiferent de ce e deja în buchet. */
export function lowStockMessage(stock: number): string | null {
  if (stock <= 0) return "Stoc epuizat";
  if (stock >= LOW_STOCK) return null;
  return stock === 1 ? "A mai rămas 1" : `Au mai rămas ${stock}`;
}

/** Mesajul de sub un fir: ce limită s-a atins sau cât stoc a rămas. null = nimic de spus. */
export function stemMessage(
  counts: StemCounts,
  items: BouquetItem[],
  item: BouquetItem,
): string | null {
  if (item.stock <= 0) return lowStockMessage(item.stock);
  if (countOf(counts, item.slug) >= item.stock) return `Mai avem doar ${item.stock}`;
  if (isFull(counts, items, item.kind)) return KIND_LIMITS[item.kind].message;
  return lowStockMessage(item.stock);
}

export function estimatePrice(
  counts: StemCounts,
  items: BouquetItem[],
  wrap: Wrap | undefined,
): number {
  return items.reduce(
    (total, item) => total + countOf(counts, item.slug) * item.priceInBani,
    wrap?.priceInBani ?? 0,
  );
}

export const formatStems = (total: number) => formatCount(total, "fir", "fire");
export const formatFlowers = (total: number) => formatCount(total, "floare", "flori");

/** Româna cere „de” de la 20 în sus: „1 fir”, „7 fire”, „25 de fire”. */
function formatCount(total: number, one: string, many: string): string {
  if (total === 1) return `1 ${one}`;
  const lastTwo = total % 100;
  const needsDe = total > 0 && (lastTwo === 0 || lastTwo >= 20);
  return needsDe ? `${total} de ${many}` : `${total} ${many}`;
}
