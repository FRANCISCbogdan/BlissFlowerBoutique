import type { BouquetItem, StemCounts, Wrap } from "../types/bouquet";
import { CLASSIC_MAX_STEMS, LOW_STOCK, MAX_STEMS, SMALL_MAX_STEMS } from "./config";

/*
 * Regulile buchetului: stoc, preț, mărime. Funcții pure, fără React:
 * primesc date și întorc un rezultat, fără să schimbe nimic.
 */

export function countOf(counts: StemCounts, slug: string): number {
  return counts[slug] ?? 0;
}

export function totalStems(counts: StemCounts): number {
  return Object.values(counts).reduce((total, count) => total + count, 0);
}

/** isActive decide dacă apare; stocul decide doar dacă se poate alege. */
export function onlyActive<T extends { isActive: boolean }>(options: T[]): T[] {
  return options.filter((option) => option.isActive);
}

export function canAdd(counts: StemCounts, item: BouquetItem): boolean {
  return item.isActive && countOf(counts, item.slug) < item.stock && totalStems(counts) < MAX_STEMS;
}

/** La limită întoarce aceeași compoziție, deci apăsările în plus nu au efect. */
export function addStem(counts: StemCounts, item: BouquetItem): StemCounts {
  if (!canAdd(counts, item)) return counts;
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

/** Mesajul de sub un fir, sau null dacă nu e nimic de spus. */
export function stockMessage(counts: StemCounts, item: BouquetItem): string | null {
  if (item.stock > 0 && countOf(counts, item.slug) >= item.stock)
    return `Mai avem doar ${item.stock}`;
  if (item.stock > 0 && totalStems(counts) >= MAX_STEMS) return `Maximum ${formatStems(MAX_STEMS)}`;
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

export type BouquetSize = "Mic" | "Clasic" | "Mare";

export function bouquetSize(total: number): BouquetSize {
  if (total <= SMALL_MAX_STEMS) return "Mic";
  return total <= CLASSIC_MAX_STEMS ? "Clasic" : "Mare";
}

/** Româna cere „de” de la 20 în sus: „1 fir”, „7 fire”, „25 de fire”. */
export function formatStems(total: number): string {
  if (total === 1) return "1 fir";
  const lastTwo = total % 100;
  const needsDe = total > 0 && (lastTwo === 0 || lastTwo >= 20);
  return needsDe ? `${total} de fire` : `${total} fire`;
}
