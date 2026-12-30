import assert from "node:assert/strict";
import { test } from "node:test";
import {
  findFlower,
  findGreenery,
  fitSize,
  fitView,
  flowerPose,
  leavePath,
  wrapStages,
} from "./geometry.ts";
import { resolveLooks } from "./look.ts";
import { createStem } from "./motion.ts";
import { FLOWER_SLOTS, GREENERY_SLOTS, NECK } from "./settings.ts";

const [look] = resolveLooks({
  slug: "crin",
  name: "Crin",
  kind: "floare",
  size: "mediu",
  images: ["/a.webp"],
});
assert.ok(look);
const flowers = FLOWER_SLOTS.map((_, slot) => createStem(look, slot));

test("toate tulpinile trec prin gura vazei", () => {
  for (const stem of flowers) {
    const { neck } = flowerPose(stem);
    assert.equal(neck.y, NECK.y);
    assert.ok(Math.abs(neck.x - NECK.x) < 40);
  }
});

test("floarea urcă drept cât tulpina e în vază și abia apoi pleacă în lateral", () => {
  const pose = flowerPose({ slot: 3, tilt: 0, shift: 0 });
  assert.ok(Math.abs(leavePath(pose, 0.2).turn) === 0);
  assert.ok(leavePath(pose, 0.2).y < 0);
  assert.ok(leavePath(pose, 1).turn < 0); // locul 3 este în stânga
});

test("atingerea găsește floarea cea mai apropiată, iar pe lângă buchet nu găsește nimic", () => {
  for (const [slot, { x, y }] of FLOWER_SLOTS.entries())
    assert.equal(findFlower(flowers, { x, y })?.slot, slot);
  assert.equal(findFlower(flowers, { x: 20, y: 1100 }), undefined);
});

test("poza păstrează proporțiile, iar latura mare devine cea cerută", () => {
  assert.deepEqual(fitSize({ width: 400, height: 200 }, 100), { width: 100, height: 50 });
  assert.deepEqual(fitSize({ width: 200, height: 400 }, 100), { width: 50, height: 100 });
});

test("pe telefon zona de atingere crește, dar câștigă tot floarea cea mai apropiată", () => {
  const beside = { x: 328, y: 200 }; // deasupra florii din locul 1
  assert.equal(findFlower(flowers, beside), undefined);
  assert.equal(findFlower(flowers, beside, 130)?.slot, 1);
});

test("verdeața se găsește după direcție, dar nu în vază", () => {
  const greenery = GREENERY_SLOTS.map((_, slot) => createStem(look, slot));
  const angle = (27 * Math.PI) / 180;
  const point = { x: NECK.x + Math.sin(angle) * 500, y: NECK.y - Math.cos(angle) * 500 };
  assert.equal(findGreenery(greenery, point)?.slot, 4);
  assert.equal(findGreenery(greenery, { x: NECK.x, y: 1000 }), undefined);
});

test("vaza încape întreagă în orice panou, la mijloc și lipită de jos", () => {
  assert.deepEqual(fitView(450, 600), { scale: 0.5, x: 0, y: 0 });
  assert.deepEqual(fitView(1200, 600), { scale: 0.5, x: 750, y: 0 }); // lat și scund
  assert.deepEqual(fitView(450, 800), { scale: 0.5, x: 0, y: 400 }); // înalt și îngust
});

test("la ambalare vaza dispare înainte să apară hârtia din față", () => {
  assert.deepEqual(wrapStages(0), { glassAlpha: 1, glassDrop: 0, gather: 0, back: 0, front: 0 });
  assert.deepEqual(wrapStages(1), { glassAlpha: 0, glassDrop: 330, gather: 1, back: 1, front: 1 });
  assert.deepEqual([wrapStages(0.5).glassAlpha, wrapStages(0.5).front], [0, 0]);
});
