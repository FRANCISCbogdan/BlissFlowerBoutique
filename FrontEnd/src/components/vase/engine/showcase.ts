import type { Look } from "./look.ts";
import type { Bouquet, Stem } from "./motion.ts";

/* Ce floare se schimbă și cu ce, în vaza care se schimbă singură. Fără canvas. */

/** Ordinea locurilor care se schimbă: amestecată, ca să nu se vadă un tipar. */
const TURNS = [
  { group: "flowers", slot: 5 },
  { group: "flowers", slot: 1 },
  { group: "greenery", slot: 0 },
  { group: "flowers", slot: 4 },
  { group: "flowers", slot: 0 },
  { group: "greenery", slot: 3 },
  { group: "flowers", slot: 8 },
  { group: "flowers", slot: 6 },
  { group: "greenery", slot: 1 },
  { group: "flowers", slot: 3 },
] as const;

export function stemForTurn(bouquet: Bouquet, turn: number): Stem | undefined {
  const place = TURNS[turn % TURNS.length];
  return place && bouquet[place.group].find((stem) => stem.slot === place.slot);
}

/**
 * Următoarea floare din listă, alta decât cea care pleacă și care nu apare deja de două ori.
 * `from` este poziția din listă; se întoarce și poziția de la care continuăm data viitoare.
 */
export function nextArrival(
  arrivals: Look[],
  from: number,
  leaving: Look,
  flowers: Stem[],
): { look: Look; position: number } {
  for (let tried = 0; tried < arrivals.length; tried++) {
    const look = arrivals[(from + tried) % arrivals.length];
    if (!look || look.slug === leaving.slug) continue;
    if (flowers.filter((stem) => stem.look.src === look.src).length > 1) continue;
    return { look, position: from + tried + 1 };
  }
  return { look: leaving, position: from }; // nimic potrivit: se întoarce aceeași floare
}
