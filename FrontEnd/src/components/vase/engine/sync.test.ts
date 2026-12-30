import assert from "node:assert/strict";
import { test } from "node:test";
import type { StemCounts } from "../../../lib/types/bouquet.ts";
import type { VaseItem } from "./look.ts";
import { createBouquet, isDeparting, stepBouquet, type Bouquet, type Stem } from "./motion.ts";
import { DURATION, FLOWER_SLOTS } from "./settings.ts";
import { removeStems, syncBouquet } from "./sync.ts";

const item = (slug: string, changes: Partial<VaseItem> = {}): VaseItem => ({
  slug,
  name: slug,
  kind: "floare",
  size: "mediu",
  images: [`/img/${slug}.webp`],
  ...changes,
});
const items = [
  item("crin", { images: ["/img/crin.webp", "/img/crin-2.webp"] }),
  item("bujor"),
  item("feriga", { kind: "verdeata" }),
];

const sync = (bouquet: Bouquet, counts: StemCounts, isInstant = false) =>
  syncBouquet(bouquet, items, counts, isInstant);
const present = (stems: Stem[]) => stems.filter((stem) => !isDeparting(stem));
const slugs = ({ flowers, greenery }: Bouquet) =>
  present([...flowers, ...greenery]).map((stem) => stem.look.slug);
const run = (bouquet: Bouquet, seconds: number) => {
  for (let time = 0; time < seconds; time += 1 / 60) stepBouquet(bouquet, 1 / 60, time);
};

test("ce lipsește intră de sus, fiecare pe locul lui", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: 2, bujor: 1, feriga: 1 });
  assert.deepEqual(slugs(bouquet).sort(), ["bujor", "crin", "crin", "feriga"]);
  assert.ok(bouquet.flowers.every((stem) => stem.phase === "entering" && stem.exit === 1));
  assert.equal(new Set(bouquet.flowers.map((stem) => stem.slot)).size, 3);
});

test("la mai multe flori deodată intră pe rând, iar felurile alternează", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: 2, bujor: 2 });
  assert.deepEqual(slugs(bouquet), ["crin", "bujor", "crin", "bujor"]);
  const waits = bouquet.flowers.map((stem) => stem.wait);
  assert.ok(waits.every((wait, index) => index === 0 || wait > (waits[index - 1] ?? 0)));
});

test("a doua floare de același fel folosește cealaltă poză", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: 1 });
  sync(bouquet, { crin: 2 });
  assert.equal(new Set(bouquet.flowers.map((stem) => stem.look.src)).size, 2);
});

test("minus scoate ultima floare adăugată", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: 1 });
  sync(bouquet, { crin: 2 });
  const [first, second] = bouquet.flowers;
  sync(bouquet, { crin: 1 });
  assert.ok(first && second);
  assert.deepEqual([isDeparting(first), isDeparting(second)], [false, true]);
});

test("după atingere iese exact floarea atinsă, iar numărul din React nu mai scoate alta", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: 3 });
  run(bouquet, 3);
  const touched = bouquet.flowers[0];
  assert.ok(touched);
  removeStems(bouquet, [touched], false);
  sync(bouquet, { crin: 2 });
  assert.deepEqual(
    bouquet.flowers.map((stem) => isDeparting(stem)),
    [true, false, false],
  );
  run(bouquet, DURATION.leave + 0.1);
  assert.equal(bouquet.flowers.length, 2);
});

test("vaza plină primește o floare nouă imediat ce alta pleacă, fără să se ciocnească", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: FLOWER_SLOTS.length });
  run(bouquet, 5);
  sync(bouquet, { crin: FLOWER_SLOTS.length - 1 });
  sync(bouquet, { crin: FLOWER_SLOTS.length - 1, bujor: 1 });
  const peony = bouquet.flowers.find((stem) => stem.look.slug === "bujor");
  const lily = bouquet.flowers.find(isDeparting);
  assert.ok(peony && lily);
  assert.equal(peony.slot, lily.slot);
  assert.equal(peony.wait, DURATION.leave);
});

test("golirea scoate tot; o floare dispărută din catalog pleacă și ea", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: 2, feriga: 2 });
  syncBouquet(bouquet, items.slice(1), { crin: 2, feriga: 2 }, false);
  assert.deepEqual(slugs(bouquet), ["feriga", "feriga"]);
  sync(bouquet, {});
  run(bouquet, DURATION.leave + 0.1);
  assert.deepEqual([bouquet.flowers, bouquet.greenery], [[], []]);
});

test("cu mișcare redusă, florile apar și dispar direct", () => {
  const bouquet = createBouquet();
  sync(bouquet, { crin: 2 }, true);
  assert.ok(bouquet.flowers.every((stem) => stem.phase === "still" && stem.exit === 0));
  sync(bouquet, { crin: 1 }, true);
  assert.equal(bouquet.flowers.length, 1);
});
