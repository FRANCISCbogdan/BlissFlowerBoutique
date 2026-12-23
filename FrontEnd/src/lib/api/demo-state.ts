import { isValidStock } from "@/lib/stock/rules";
import type { BouquetItem } from "@/lib/types/bouquet";

/** Diferențele față de datele de exemplu. */
export interface DemoState {
  /** După id. */
  changes: Record<string, { stock?: number; isActive?: boolean }>;
  added: BouquetItem[];
}

/*
 * Verifică ce vine din localStorage. Scris de mână, nu cu Zod: fișierul este folosit și de
 * /buchetul-tau, iar Zod ar adăuga circa 70 KB la pagina clienților.
 */
export function isDemoState(value: unknown): value is DemoState {
  return (
    isRecord(value) &&
    isRecord(value.changes) &&
    Object.values(value.changes).every(isChange) &&
    Array.isArray(value.added) &&
    value.added.every(isItem)
  );
}

function isChange(value: unknown): boolean {
  return (
    isRecord(value) &&
    (value.stock === undefined || isStock(value.stock)) &&
    (value.isActive === undefined || typeof value.isActive === "boolean")
  );
}

function isItem(value: unknown): boolean {
  return (
    isRecord(value) &&
    [value.id, value.slug, value.name].every((text) => typeof text === "string") &&
    (value.kind === "floare" || value.kind === "verdeata") &&
    (value.size === "mic" || value.size === "mediu" || value.size === "mare") &&
    Array.isArray(value.images) &&
    value.images.length > 0 &&
    value.images.every((src) => typeof src === "string" && src.startsWith("/img/")) &&
    Number.isInteger(value.priceInBani) &&
    Number(value.priceInBani) > 0 &&
    isStock(value.stock) &&
    typeof value.isActive === "boolean" &&
    typeof value.isSample === "boolean"
  );
}

function isStock(value: unknown): boolean {
  return typeof value === "number" && isValidStock(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
