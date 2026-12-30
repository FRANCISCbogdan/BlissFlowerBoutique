import { DURATION, FLOWER_SLOTS, SPRING } from "./settings.ts";
import type { Look } from "./look.ts";

/*
 * Mișcarea firelor, fără desen. Pozițiile stau în obiecte simple, schimbate la fiecare cadru;
 * React nu știe de ele.
 */

export interface Stem {
  look: Look;
  /** Al câtelea loc din FLOWER_SLOTS sau GREENERY_SLOTS. */
  slot: number;
  phase: "still" | "leaving" | "entering";
  /** 0 = în vază, 1 = ieșit de tot din ecran. */
  exit: number;
  /** Cât mai așteaptă până intră, în secunde. */
  wait: number;
  /** Cine intră în locul lui. null = locul rămâne gol. */
  next: Look | null;
  /** Înclinarea și deplasarea laterală față de loc, cu vitezele lor. */
  tilt: number;
  tiltSpeed: number;
  shift: number;
  shiftSpeed: number;
  /** Decalaj, ca firele să nu se legene la unison. */
  swayPhase: number;
}

export interface Bouquet {
  flowers: Stem[];
  greenery: Stem[];
  /** 0 = în vază, 1 = ambalat. */
  wrap: number;
}

export const createBouquet = (): Bouquet => ({ flowers: [], greenery: [], wrap: 0 });

export function createStem(look: Look, slot: number): Stem {
  return {
    look,
    slot,
    phase: "still",
    exit: 0,
    wait: 0,
    next: null,
    tilt: 0,
    tiltSpeed: 0,
    shift: 0,
    shiftSpeed: 0,
    swayPhase: Math.random() * 6,
  };
}

/** Firul pleacă și nu îl înlocuiește nimeni: locul lui este deja ca și liber. */
export const isDeparting = (stem: Stem) => stem.phase === "leaving" && !stem.next;

/** Pornește ieșirea, fără să-i miște pe vecini: așa se golește vaza dintr-odată. */
export function release(stem: Stem, next: Look | null): void {
  stem.phase = "leaving";
  stem.next = next;
}

/** Scoate firul din vază; `next` îi ia locul. Vecinii sunt împinși puțin. */
export function sendOut(bouquet: Bouquet, stem: Stem, next: Look | null): void {
  release(stem, next);
  pushNeighbours(bouquet, stem.slot, 1);
}

/** Florile primesc un impuls dinspre loc, mai slab cu distanța; verdeața tremură. */
function pushNeighbours({ flowers, greenery }: Bouquet, slot: number, force: number): void {
  const from = FLOWER_SLOTS[slot];
  if (!from) return;
  for (const stem of flowers) {
    const to = FLOWER_SLOTS[stem.slot];
    if (!to || stem.slot === slot) continue;
    const push = force * Math.exp(-Math.hypot(from.x - to.x, from.y - to.y) / 260);
    const side = Math.sign(to.x - from.x) || 1;
    stem.tiltSpeed += side * push * 1.5;
    stem.shiftSpeed += side * push * 150;
  }
  for (const stem of greenery) stem.tiltSpeed += (Math.random() - 0.5) * force * 0.7;
}

/** Un pas de timp, în secunde. `time` este ceasul paginii, pentru balans. */
export function stepBouquet(bouquet: Bouquet, dt: number, time: number): void {
  for (const stems of [bouquet.flowers, bouquet.greenery]) {
    // De la coadă, ca ștergerea unui fir să nu sară peste următorul.
    for (let index = stems.length - 1; index >= 0; index--) {
      const stem = stems[index];
      if (!stem) continue;
      if (stem.phase === "leaving") {
        stem.exit += dt / DURATION.leave;
        if (stem.exit >= 1) {
          if (!stem.next) {
            stems.splice(index, 1);
            continue;
          }
          replaceStem(stem, stem.next);
        }
      } else if (stem.phase === "entering") {
        stem.wait -= dt;
        if (stem.wait < 0) stem.exit -= dt / DURATION.enter;
        if (stem.exit <= 0) {
          stem.exit = 0;
          stem.phase = "still";
          pushNeighbours(bouquet, stem.slot, 0.8);
        }
      }
      stepSprings(stem, dt, time);
    }
  }
}

/** Un pas spre ambalat sau înapoi spre vază, din orice punct al animației. */
export function stepWrap(bouquet: Bouquet, isWrapped: boolean, dt: number): void {
  const left = (isWrapped ? 1 : 0) - bouquet.wrap;
  bouquet.wrap += Math.sign(left) * Math.min(Math.abs(left), dt / DURATION.wrap);
}

function replaceStem(stem: Stem, next: Look): void {
  stem.look = next;
  stem.next = null;
  stem.phase = "entering";
  stem.exit = 1;
  stem.wait = DURATION.gap;
}

function stepSprings(stem: Stem, dt: number, time: number): void {
  const { tilt, shift, sway } = SPRING;
  const breeze = Math.sin(time * sway.speed + stem.swayPhase) * sway.force;
  stem.tiltSpeed += (-stem.tilt * tilt.pull - stem.tiltSpeed * tilt.brake + breeze) * dt;
  stem.tilt += stem.tiltSpeed * dt;
  stem.shiftSpeed += (-stem.shift * shift.pull - stem.shiftSpeed * shift.brake) * dt;
  stem.shift += stem.shiftSpeed * dt;
}
