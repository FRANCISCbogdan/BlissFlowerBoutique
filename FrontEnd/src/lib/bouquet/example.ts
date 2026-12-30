import type { BouquetItem, StemCounts, StemKind } from "../types/bouquet.ts";
import { EXAMPLE_FLOWERS, EXAMPLE_GREENERY } from "./config.ts";
import { addStem, canAdd, countKind, countOf } from "./rules.ts";

/**
 * „Pune un exemplu”: completează buchetul până la numărul din config, fără să scoată nimic din
 * ce e ales. Respectă stocul și limitele; dacă nu sunt destule fire, se oprește mai devreme.
 */
export function fillExample(counts: StemCounts, items: BouquetItem[]): StemCounts {
  const withFlowers = fillKind(counts, items, "floare", EXAMPLE_FLOWERS);
  return fillKind(withFlowers, items, "verdeata", EXAMPLE_GREENERY);
}

/** Adaugă mereu firul care apare cel mai puțin, ca buchetul să fie amestecat. */
function fillKind(counts: StemCounts, items: BouquetItem[], kind: StemKind, target: number) {
  let filled = counts;
  while (countKind(filled, items, kind) < target) {
    const available = items.filter((item) => item.kind === kind && canAdd(filled, items, item));
    const [first, ...others] = available;
    if (!first) break;
    const rarest = others.reduce(
      (best, item) => (countOf(filled, item.slug) < countOf(filled, best.slug) ? item : best),
      first,
    );
    filled = addStem(filled, items, rarest);
  }
  return filled;
}
