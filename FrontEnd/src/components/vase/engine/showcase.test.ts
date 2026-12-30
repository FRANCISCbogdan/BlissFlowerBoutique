import assert from "node:assert/strict";
import { test } from "node:test";
import { homeVase } from "../../../content/homeVase.ts";
import { sampleBouquetItems } from "../../../lib/api/sample-bouquet.ts";
import { pickLooks } from "./look.ts";
import { createStem } from "./motion.ts";
import { FLOWER_SLOTS, GREENERY_SLOTS } from "./settings.ts";
import { nextArrival, stemForTurn } from "./showcase.ts";

const pick = (slugs: string[]) => pickLooks(sampleBouquetItems, slugs);
const flowers = pick(homeVase.flowers).map(createStem);
const greenery = pick(homeVase.greenery).map(createStem);

test("vaza de pe prima pagină are toate locurile ocupate din catalog", () => {
  assert.equal(flowers.length, FLOWER_SLOTS.length);
  assert.equal(greenery.length, GREENERY_SLOTS.length);
  assert.equal(pick(homeVase.arrivals).length, homeVase.arrivals.length);
});

test("intră mereu altă floare și niciuna nu apare de trei ori", () => {
  const arrivals = pick(homeVase.arrivals);
  const current = pick(homeVase.flowers).map(createStem);
  let position = 0;
  for (let turn = 0; turn < 60; turn++) {
    const stem = stemForTurn({ flowers: current, greenery, wrap: 0 }, turn);
    assert.ok(stem);
    if (stem.look.kind === "verdeata") continue;
    const next = nextArrival(arrivals, position, stem.look, current);
    assert.notEqual(next.look.slug, stem.look.slug);
    stem.look = next.look;
    position = next.position;
    assert.ok(current.filter(({ look }) => look.src === next.look.src).length <= 2);
  }
});

test("cu o singură floare în listă, se întoarce aceeași, fără buclă infinită", () => {
  const [only] = pick(["trandafir-alb"]);
  assert.ok(only);
  assert.equal(nextArrival([only], 0, only, [createStem(only, 0)]).look, only);
});
