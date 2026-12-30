import { isValidStock } from "../stock/rules.ts";
import type { BouquetItem } from "../types/bouquet.ts";

export interface StockChange {
  stock?: number;
  isActive?: boolean;
}

/** Diferențele față de datele de exemplu. */
export interface DemoState {
  /** După id. */
  changes: Record<string, StockChange>;
  added: BouquetItem[];
}

export const EMPTY_STATE: DemoState = { changes: {}, added: [] };

/*
 * Citește ce vine din localStorage și păstrează doar ce este valabil: o floare salvată cu o poză
 * care nu mai există dispare singură, fără să strice restul modificărilor.
 *
 * Scris de mână, nu cu Zod: fișierul este folosit și de /buchetul-tau, iar Zod ar adăuga circa
 * 70 KB la pagina clienților.
 */
export function readDemoState(value: unknown): DemoState {
  if (!isRecord(value)) return EMPTY_STATE;
  const changes = isRecord(value.changes) ? Object.entries(value.changes) : [];
  const added: unknown[] = Array.isArray(value.added) ? value.added : [];
  return {
    changes: Object.fromEntries(
      changes.filter((entry): entry is [string, StockChange] => isChange(entry[1])),
    ),
    added: added.filter(isItem),
  };
}

function isChange(value: unknown): value is StockChange {
  return (
    isRecord(value) &&
    (value.stock === undefined || isStock(value.stock)) &&
    (value.isActive === undefined || typeof value.isActive === "boolean")
  );
}

function isItem(value: unknown): value is BouquetItem {
  return (
    isRecord(value) &&
    [value.id, value.slug, value.name].every((text) => typeof text === "string") &&
    (value.kind === "floare" || value.kind === "verdeata") &&
    (value.size === "mic" || value.size === "mediu" || value.size === "mare") &&
    Array.isArray(value.images) &&
    value.images.length > 0 &&
    value.images.every(isPhoto) &&
    (value.vaseImages === undefined || isVaseImages(value.vaseImages)) &&
    Number.isInteger(value.priceInBani) &&
    Number(value.priceInBani) > 0 &&
    isStock(value.stock) &&
    typeof value.isActive === "boolean" &&
    typeof value.isSample === "boolean"
  );
}

/** Desenele .svg de la început s-au înlocuit cu poze, deci nu mai există. */
function isPhoto(value: unknown): boolean {
  return typeof value === "string" && value.startsWith("/img/") && !value.endsWith(".svg");
}

function isVaseImages(value: unknown): boolean {
  return Array.isArray(value) && value.length > 0 && value.every(isVaseImage);
}

/** O valoare greșită ar strica desenul vazei, deci se verifică și intervalul, nu doar tipul. */
function isVaseImage(value: unknown): boolean {
  return (
    isRecord(value) &&
    isPhoto(value.src) &&
    [value.maxSide, value.stemWidth].every((size) => size === undefined || isPositive(size)) &&
    (value.cut === undefined || isCut(value.cut))
  );
}

function isCut(value: unknown): boolean {
  if (!Array.isArray(value) || value.length !== 2) return false;
  const [keep, stemOffset]: unknown[] = value;
  return isPositive(keep) && Number(keep) <= 1 && Number.isFinite(stemOffset);
}

function isPositive(value: unknown): boolean {
  return Number.isFinite(value) && Number(value) > 0;
}

function isStock(value: unknown): boolean {
  return typeof value === "number" && isValidStock(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
