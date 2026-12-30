import assert from "node:assert/strict";
import { test } from "node:test";
import type { BouquetItem, Wrap } from "../types/bouquet.ts";
import { MAX_FLOWERS, MAX_GREENERY, MIN_FLOWERS } from "./config.ts";
import {
  addStem,
  availableWrap,
  canAdd,
  estimatePrice,
  fitToStock,
  formatFlowers,
  formatStems,
  hasMinimumFlowers,
  lowStockMessage,
  removeStem,
  stemMessage,
} from "./rules.ts";

const flower = (slug: string, changes: Partial<BouquetItem> = {}): BouquetItem => ({
  id: slug,
  slug,
  name: slug,
  kind: "floare",
  images: ["/img/test.webp"],
  priceInBani: 1000,
  stock: 10,
  isActive: true,
  size: "mediu",
  isSample: true,
  ...changes,
});

const wrap = (id: string, changes: Partial<Wrap> = {}): Wrap => ({
  id,
  name: id,
  backImage: "/img/spate.webp",
  frontImage: "/img/fata.webp",
  priceInBani: 1500,
  stock: 1,
  isActive: true,
  isSample: true,
  ...changes,
});

test("adaugă și scoate câte un fir, fără să schimbe compoziția primită", () => {
  const rose = flower("trandafir");
  const start = { trandafir: 1 };
  assert.deepEqual(addStem(start, [rose], rose), { trandafir: 2 });
  assert.deepEqual(removeStem(start, rose), { trandafir: 0 });
  assert.deepEqual(start, { trandafir: 1 });
});

test("nu scoate sub zero", () => {
  const empty = {};
  assert.equal(removeStem(empty, flower("trandafir")), empty);
});

test("nu trece peste stoc și întoarce aceeași compoziție", () => {
  const rose = flower("trandafir", { stock: 2 });
  const full = { trandafir: 2 };
  assert.equal(addStem(full, [rose], rose), full);
  assert.equal(stemMessage(full, [rose], rose), "Mai avem doar 2");
});

const rose = flower("trandafir");
const lily = flower("crin", { stock: 30 });
const fern = flower("feriga", { kind: "verdeata", stock: 30 });
const eucalyptus = flower("eucalipt", { kind: "verdeata" });
const catalog = [rose, lily, fern, eucalyptus];

test("florile și verdeața au limite separate", () => {
  const manyFlowers = { crin: MAX_FLOWERS };
  assert.equal(canAdd(manyFlowers, catalog, rose), false);
  assert.equal(canAdd(manyFlowers, catalog, fern), true);
  assert.equal(canAdd({ crin: MAX_FLOWERS - 1 }, catalog, rose), true);

  const muchGreenery = { feriga: MAX_GREENERY };
  assert.equal(canAdd(muchGreenery, catalog, eucalyptus), false);
  assert.equal(canAdd(muchGreenery, catalog, rose), true);
});

test("mesajul spune ce limită s-a atins: stocul, florile sau verdeața", () => {
  const counts = { crin: MAX_FLOWERS, feriga: MAX_GREENERY };
  assert.equal(stemMessage(counts, catalog, rose), `Flori: maximum ${MAX_FLOWERS}`);
  assert.equal(stemMessage(counts, catalog, eucalyptus), `Verdeață: maximum ${MAX_GREENERY}`);
  assert.equal(stemMessage(counts, catalog, flower("cala", { stock: 0 })), "Stoc epuizat");
  assert.equal(stemMessage({}, catalog, rose), null);
});

test("minimul numără doar florile", () => {
  assert.equal(hasMinimumFlowers({ crin: MIN_FLOWERS - 1, feriga: 5 }, catalog), false);
  assert.equal(hasMinimumFlowers({ crin: MIN_FLOWERS - 1, trandafir: 1 }, catalog), true);
});

test("o floare fără stoc sau scoasă din sezon nu se poate adăuga", () => {
  assert.equal(canAdd({}, [], flower("trandafir", { stock: 0 })), false);
  assert.equal(canAdd({}, [], flower("trandafir", { isActive: false })), false);
});

test("compoziția se reduce când scade stocul sau dispare o floare", () => {
  const items = [flower("trandafir", { stock: 2 }), flower("crin", { isActive: false })];
  assert.deepEqual(fitToStock({ trandafir: 5, crin: 1, necunoscut: 1 }, items), {
    trandafir: 2,
    crin: 0,
    necunoscut: 0,
  });
});

test("dacă totul e în stoc, fitToStock întoarce același obiect", () => {
  const counts = { trandafir: 2 };
  assert.equal(fitToStock(counts, [flower("trandafir")]), counts);
});

test("prețul include florile și ambalajul", () => {
  const items = [flower("trandafir"), flower("eucalipt", { priceInBani: 500 })];
  const counts = { trandafir: 3, eucalipt: 2 };
  assert.equal(estimatePrice(counts, items, wrap("mov")), 5500);
  assert.equal(estimatePrice(counts, items, undefined), 4000);
});

test("ambalajul ales rămâne cât există; altfel se ia primul disponibil", () => {
  const wraps = [wrap("mov", { stock: 0 }), wrap("kraft"), wrap("alb")];
  assert.equal(availableWrap(wraps, "alb")?.id, "alb");
  assert.equal(availableWrap(wraps, "mov")?.id, "kraft");
  assert.equal(availableWrap([wrap("mov", { isActive: false })], "mov"), undefined);
});

test("mesajele de stoc și formele de plural", () => {
  assert.equal(lowStockMessage(0), "Stoc epuizat");
  assert.equal(lowStockMessage(1), "A mai rămas 1");
  assert.equal(lowStockMessage(4), "Au mai rămas 4");
  assert.equal(lowStockMessage(5), null);
  assert.deepEqual([1, 3, 20].map(formatFlowers), ["1 floare", "3 flori", "20 de flori"]);
  assert.deepEqual([1, 7, 20, 101].map(formatStems), ["1 fir", "7 fire", "20 de fire", "101 fire"]);
});
