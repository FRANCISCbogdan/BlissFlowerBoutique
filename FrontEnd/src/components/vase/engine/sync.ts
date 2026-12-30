import type { StemCounts } from "../../../lib/types/bouquet.ts";
import { resolveLooks, type Look, type VaseItem } from "./look.ts";
import { createStem, isDeparting, release, sendOut, type Bouquet, type Stem } from "./motion.ts";
import { DURATION, FILL_ORDER } from "./settings.ts";

/**
 * Aduce vaza la compoziția din React: ce lipsește intră de sus, ce e în plus iese. React spune
 * doar câte fire sunt din fiecare; care anume pleacă și unde se așază cele noi se hotărăște aici.
 *
 * isInstant: fără zbor, pentru prefers-reduced-motion.
 */
export function syncBouquet(
  bouquet: Bouquet,
  items: VaseItem[],
  counts: StemCounts,
  isInstant: boolean,
): void {
  const wanted = new Map(items.map(({ slug }) => [slug, counts[slug] ?? 0]));
  const kept = new Map<string, Stem[]>();
  const extra: Stem[] = [];

  for (const stem of [...bouquet.flowers, ...bouquet.greenery]) {
    if (isDeparting(stem)) continue;
    const { slug } = stem.look;
    const same = kept.get(slug) ?? [];
    // Primele rămân, deci pleacă ultimul adăugat.
    if (same.length < (wanted.get(slug) ?? 0)) kept.set(slug, [...same, stem]);
    else extra.push(stem);
  }

  removeStems(bouquet, extra, isInstant);

  const missing = items.flatMap((item) => {
    const same = kept.get(item.slug) ?? [];
    const count = Math.max(0, (wanted.get(item.slug) ?? 0) - same.length);
    return Array.from({ length: count }, (_, copy) => ({ item, same, copy }));
  });
  // Întâi câte unul din fiecare, apoi al doilea: florile la fel nu ajung una lângă alta.
  missing.sort((a, b) => a.copy - b.copy);

  const added = { floare: 0, verdeata: 0 };
  for (const { item, same } of missing) {
    const look = rarestLook(resolveLooks(item), same);
    if (!look) continue;
    const delay = added[item.kind]++ * DURATION.stagger;
    const stem = addStem(bouquet, look, isInstant ? null : delay);
    if (stem) same.push(stem);
  }
}

/** Scoate exact firele primite. Unul singur îi mișcă pe vecini; mai multe pleacă împreună. */
export function removeStems(bouquet: Bouquet, stems: Stem[], isInstant: boolean): void {
  if (isInstant) {
    bouquet.flowers = bouquet.flowers.filter((stem) => !stems.includes(stem));
    bouquet.greenery = bouquet.greenery.filter((stem) => !stems.includes(stem));
    return;
  }
  const [only, ...others] = stems;
  if (only && others.length === 0) sendOut(bouquet, only, null);
  else for (const stem of stems) release(stem, null);
}

/** Poza folosită cel mai puțin până acum, ca florile de același fel să nu fie identice. */
function rarestLook(looks: Look[], same: Stem[]): Look | undefined {
  const uses = ({ src }: Look) => same.filter((stem) => stem.look.src === src).length;
  return [...looks].sort((a, b) => uses(a) - uses(b))[0];
}

/** delay: după câte secunde intră; null = este deja la locul lui. */
function addStem(bouquet: Bouquet, look: Look, delay: number | null): Stem | undefined {
  const stems = look.kind === "floare" ? bouquet.flowers : bouquet.greenery;
  const free = FILL_ORDER[look.kind].filter(
    (slot) => !stems.some((stem) => stem.slot === slot && !isDeparting(stem)),
  );
  // Un loc gol; dacă nu este, unul din care o floare tocmai pleacă.
  const leaving = (slot: number) => stems.find((stem) => stem.slot === slot);
  const slot = free.find((option) => !leaving(option)) ?? free[0];
  if (slot === undefined) return undefined;

  const stem = createStem(look, slot);
  if (delay !== null) {
    const before = leaving(slot);
    stem.phase = "entering";
    stem.exit = 1;
    // Așteaptă să iasă floarea dinainte, ca să nu treacă una prin alta.
    stem.wait = Math.max(delay, before ? (1 - before.exit) * DURATION.leave : 0);
  }
  stems.push(stem);
  return stem;
}
