import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleBouquetItems } from "../api/sample-bouquet.ts";
import type { StemCounts } from "../types/bouquet.ts";
import { EXAMPLE_FLOWERS, EXAMPLE_GREENERY, MAX_FLOWERS, MIN_FLOWERS } from "./config.ts";
import { fillExample } from "./example.ts";
import { countKind, countOf, onlyActive } from "./rules.ts";

const items = onlyActive(sampleBouquetItems);
const flowersIn = (counts: StemCounts) => countKind(counts, items, "floare");
const greeneryIn = (counts: StemCounts) => countKind(counts, items, "verdeata");

test("exemplul se poate ambala și lasă loc pentru încă o floare", () => {
  const example = fillExample({}, items);
  assert.equal(flowersIn(example), EXAMPLE_FLOWERS);
  assert.equal(greeneryIn(example), EXAMPLE_GREENERY);
  assert.ok(EXAMPLE_FLOWERS >= MIN_FLOWERS && EXAMPLE_FLOWERS < MAX_FLOWERS);
});

test("exemplul respectă stocul și nu folosește flori epuizate", () => {
  const example = fillExample({}, items);
  for (const item of items) assert.ok(countOf(example, item.slug) <= item.stock);
  assert.equal(countOf(example, "trandafir-alb"), 0); // stoc 0 în datele de exemplu
});

test("ce e ales rămâne, iar restul se completează", () => {
  const example = fillExample({ "trandafir-corai": 6 }, items);
  assert.equal(countOf(example, "trandafir-corai"), 6);
  assert.equal(flowersIn(example), EXAMPLE_FLOWERS);
});

test("un buchet deja plin nu se schimbă", () => {
  const full = { "trandafir-corai": MAX_FLOWERS, eucalipt: EXAMPLE_GREENERY };
  assert.equal(fillExample(full, items), full);
});

test("cu stoc puțin se oprește mai devreme, fără să se blocheze", () => {
  const scarce = items.map((item) => ({ ...item, stock: item.slug === "santini-verde" ? 2 : 0 }));
  assert.deepEqual(fillExample({}, scarce), { "santini-verde": 2 });
  assert.deepEqual(fillExample({}, []), {});
});
