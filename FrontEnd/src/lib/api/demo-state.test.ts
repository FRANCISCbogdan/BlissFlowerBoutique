import assert from "node:assert/strict";
import { test } from "node:test";
import { listPhotos } from "../../components/admin/photos.ts";
import { resolveLooks } from "../../components/vase/engine/look.ts";
import { DEFAULT_LOOK } from "../../components/vase/engine/settings.ts";
import type { BouquetItem } from "../types/bouquet.ts";
import { applyState } from "./demo-catalog.ts";
import { readDemoState } from "./demo-state.ts";
import { sampleBouquetItems, sampleWraps } from "./sample-bouquet.ts";

const photos = listPhotos(sampleBouquetItems);

/** Ce salvează formularul din /admin/stoc pentru poza aleasă. */
function addedWith(src: string, changes: Partial<BouquetItem> = {}): BouquetItem {
  const photo = photos.find((option) => option.src === src);
  assert.ok(photo);
  return {
    id: "demo-nou",
    slug: "nou",
    name: "Nou",
    kind: photo.kind,
    images: [src],
    vaseImages: photo.vaseImages,
    priceInBani: 1200,
    stock: 8,
    isActive: true,
    size: "mic",
    isSample: true,
    ...changes,
  };
}
/** Drumul prin localStorage: devine text, apoi se citește înapoi. */
const reload = (added: unknown[], changes: unknown = {}) =>
  readDemoState(JSON.parse(JSON.stringify({ changes, added })));

test("verdeața adăugată preia tăietura pozei, iar mărimea vine din formular", () => {
  const [look] = resolveLooks(addedWith("/img/verdeata/feriga-mic.webp"));
  assert.equal(look?.src, "/img/verdeata/feriga.webp");
  assert.deepEqual([look?.keep, look?.stemOffset], [0.6312, 0.075]);
  assert.equal(look?.maxSide, DEFAULT_LOOK.verdeata.maxSide.mic);
});

test("a doua poză a unei flori aduce doar valorile ei", () => {
  const looks = resolveLooks(addedWith("/img/flori/trandafir-corai-2.webp"));
  assert.deepEqual(
    looks.map((look) => look.src),
    ["/img/flori/trandafir-corai-2.webp"],
  );
});

test("floarea adăugată supraviețuiește salvării și ajunge în catalog", () => {
  const item = addedWith("/img/flori/cala-alba.webp");
  const { items } = applyState(sampleBouquetItems, sampleWraps, reload([item]));
  assert.deepEqual(items.at(-1), item);
});

test("florile salvate înainte de vază, fără vaseImages, rămân valabile", () => {
  const old = addedWith("/img/flori/cala-alba.webp", { vaseImages: undefined });
  assert.equal(reload([old]).added.length, 1);
});

test("o floare cu un desen șters dispare singură, fără să strice restul", () => {
  const good = addedWith("/img/flori/cala-alba.webp");
  const gone = { ...good, id: "demo-vechi", images: ["/img/verdeata/ruscus.svg"] };
  const state = reload([gone, good], { f1: { stock: 7 }, f2: { stock: -1 } });
  assert.deepEqual(state.added, [good]);
  assert.deepEqual(state.changes, { f1: { stock: 7 } });
});

test("valorile de desen greșite sunt respinse", () => {
  const src = "/img/flori/cala-alba.webp";
  for (const vaseImages of [
    [],
    [{ src, cut: [1.4, 0] }],
    [{ src, cut: [0.5] }],
    [{ src, maxSide: 0 }],
  ])
    assert.equal(reload([{ ...addedWith(src), vaseImages }]).added.length, 0);
});

test("orice altceva în localStorage înseamnă datele de exemplu", () => {
  for (const value of [null, 3, "text", [], {}, { changes: 1, added: 2 }])
    assert.deepEqual(readDemoState(value), { changes: {}, added: [] });
});
