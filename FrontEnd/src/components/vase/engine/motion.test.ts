import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveLooks, type Look } from "./look.ts";
import { createStem, sendOut, stepBouquet, stepWrap, type Bouquet } from "./motion.ts";
import { DURATION } from "./settings.ts";

const look = (slug: string): Look => {
  const [first] = resolveLooks({
    slug,
    name: slug,
    kind: "floare",
    size: "mediu",
    images: ["/a.webp"],
  });
  assert.ok(first);
  return first;
};
const bouquetOf = (...slugs: string[]): Bouquet => ({
  flowers: slugs.map((slug, slot) => createStem(look(slug), slot)),
  greenery: [],
  wrap: 0,
});
const run = (bouquet: Bouquet, seconds: number) => {
  for (let time = 0; time < seconds; time += 1 / 120) stepBouquet(bouquet, 1 / 120, time);
};

test("floarea iese, iar alta intră și rămâne în același loc", () => {
  const bouquet = bouquetOf("crin", "bujor");
  const [stem] = bouquet.flowers;
  assert.ok(stem);
  sendOut(bouquet, stem, look("cala"));
  run(bouquet, DURATION.leave / 2);
  assert.equal(stem.look.slug, "crin");
  assert.ok(stem.exit > 0 && stem.exit < 1);
  run(bouquet, DURATION.leave / 2 + DURATION.gap + DURATION.enter + 0.1);
  assert.equal(stem.look.slug, "cala");
  assert.deepEqual([stem.phase, stem.exit, stem.slot], ["still", 0, 0]);
});

test("fără înlocuitoare, locul rămâne gol", () => {
  const bouquet = bouquetOf("crin", "bujor");
  const [stem] = bouquet.flowers;
  assert.ok(stem);
  sendOut(bouquet, stem, null);
  run(bouquet, DURATION.leave + 0.1);
  assert.deepEqual(
    bouquet.flowers.map(({ look: { slug } }) => slug),
    ["bujor"],
  );
});

test("vecina este împinsă, apoi se liniștește", () => {
  const bouquet = bouquetOf("crin", "bujor");
  const [stem, neighbour] = bouquet.flowers;
  assert.ok(stem && neighbour);
  sendOut(bouquet, stem, null);
  run(bouquet, 0.1);
  assert.ok(Math.abs(neighbour.shift) > 1);
  run(bouquet, 6);
  assert.ok(Math.abs(neighbour.shift) < 0.1);
  assert.ok(Math.abs(neighbour.tilt) < 0.01);
});

test("ambalarea durează cât scrie în setări și se poate întoarce din mijloc", () => {
  const bouquet = bouquetOf("crin");
  stepWrap(bouquet, true, DURATION.wrap / 2);
  assert.equal(bouquet.wrap, 0.5);
  stepWrap(bouquet, true, DURATION.wrap);
  assert.equal(bouquet.wrap, 1);
  stepWrap(bouquet, false, DURATION.wrap * 2);
  assert.equal(bouquet.wrap, 0);
});
