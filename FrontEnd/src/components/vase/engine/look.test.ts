import assert from "node:assert/strict";
import { test } from "node:test";
import { pickLooks, resolveLooks, type VaseItem } from "./look.ts";
import { DEFAULT_LOOK } from "./settings.ts";

/** Exact ce salvează /admin/stoc: fără nicio valoare pentru vază. */
const peony: VaseItem = {
  slug: "bujor",
  name: "Bujor",
  kind: "floare",
  size: "mare",
  images: ["/img/flori/bujor.webp"],
};

test("o floare fără valori proprii primește poza, mărimea și tăietura implicite", () => {
  assert.deepEqual(resolveLooks(peony), [
    {
      slug: "bujor",
      name: "Bujor",
      kind: "floare",
      src: "/img/flori/bujor.webp",
      maxSide: DEFAULT_LOOK.floare.maxSide.mare,
      stemWidth: DEFAULT_LOOK.floare.stemWidth.mare,
      keep: 1, // capul florii se vede întreg
      stemOffset: 0,
    },
  ]);
});

test("o verdeață fără valori proprii pierde tulpina goală de jos", () => {
  const [look] = resolveLooks({ ...peony, kind: "verdeata", size: "mic" });
  assert.equal(look?.maxSide, DEFAULT_LOOK.verdeata.maxSide.mic);
  assert.ok(look && look.keep > 0 && look.keep < 1);
});

test("mărimea aleasă în formular schimbă mărimea din vază", () => {
  const side = (size: VaseItem["size"]) => resolveLooks({ ...peony, size })[0]?.maxSide ?? 0;
  assert.ok(side("mic") < side("mediu") && side("mediu") < side("mare"));
});

test("valorile din catalog câștigă, iar restul se completează", () => {
  const [look] = resolveLooks({
    ...peony,
    vaseImages: [{ src: "/img/flori/bujor-vaza.webp", cut: [0.6, 0.1] }],
  });
  assert.equal(look?.src, "/img/flori/bujor-vaza.webp");
  assert.deepEqual([look?.keep, look?.stemOffset], [0.6, 0.1]);
  assert.equal(look?.maxSide, DEFAULT_LOOK.floare.maxSide.mare);
});

test("un fir repetat își folosește pozele pe rând, iar unul necunoscut se sare", () => {
  const rose: VaseItem = { ...peony, slug: "trandafir", images: ["/img/1.webp", "/img/2.webp"] };
  const looks = pickLooks([peony, rose], ["trandafir", "sters", "bujor", "trandafir", "trandafir"]);
  assert.deepEqual(
    looks.map((look) => look.src),
    ["/img/1.webp", "/img/flori/bujor.webp", "/img/2.webp", "/img/1.webp"],
  );
});
