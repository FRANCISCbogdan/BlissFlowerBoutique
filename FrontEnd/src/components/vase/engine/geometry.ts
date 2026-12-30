import { FLOWER_SLOTS, FOOT_Y, GREENERY_SLOTS, NECK, SPACE } from "./settings.ts";
import type { Stem } from "./motion.ts";

/* Unde se află fiecare fir, în spațiul de desen. Funcții pure, fără canvas. */

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Cât s-a parcurs dintr-o parte a animației, de la 0 la 1. */
const part = (t: number, from: number, to: number) => clamp01((t - from) / (to - from));

/**
 * Cum intră spațiul de desen într-un canvas de orice formă: întreg, la mijloc, lipit de jos.
 * x și y spun cât loc rămâne în stânga și sus, în unitățile spațiului de desen.
 */
export function fitView(width: number, height: number) {
  const scale = Math.min(width / SPACE.width, height / SPACE.height);
  return {
    scale,
    x: (width / scale - SPACE.width) / 2,
    y: height / scale - SPACE.height,
  };
}

/**
 * Ambalarea, dintr-o singură valoare de la 0 la 1: vaza coboară și dispare, tulpinile se strâng,
 * apoi vin hârtia din spate și cea din față. Înapoi se parcurge invers.
 */
export function wrapStages(wrap: number) {
  return {
    glassAlpha: 1 - part(wrap, 0, 0.34),
    glassDrop: easeInOut(part(wrap, 0, 0.4)) * 330,
    gather: easeInOut(part(wrap, 0.2, 0.65)),
    back: easeOut(part(wrap, 0.32, 0.72)),
    front: easeOut(part(wrap, 0.55, 1)),
  };
}

/** Cele trei puncte prin care trece tulpina: capul, gura vazei și piciorul din apă. */
export interface FlowerPose {
  head: { x: number; y: number };
  neck: { x: number; y: number };
  foot: { x: number; y: number };
  /** Înclinarea capului, în radiani. */
  tilt: number;
}

/** gather: cât s-au strâns tulpinile pentru ambalare, de la 0 la 1. */
export function flowerPose(
  { slot, tilt, shift }: Pick<Stem, "slot" | "tilt" | "shift">,
  gather = 0,
): FlowerPose {
  const place = FLOWER_SLOTS[slot] ?? { x: NECK.x, y: 0, tilt: 0 };
  // Tulpinile se încrucișează în gura vazei: un cap din stânga are piciorul în dreapta.
  const side = place.x - NECK.x;
  return {
    head: { x: place.x - side * 0.1 * gather + shift, y: place.y + 30 * gather },
    neck: { x: NECK.x + side * (0.16 - 0.09 * gather), y: NECK.y + 86 * gather },
    foot: { x: NECK.x - side * (0.24 - 0.12 * gather), y: FOOT_Y - 44 * gather },
    tilt: toRadians(place.tilt) + tilt,
  };
}

/** Cât a urcat un fir care iese. Pornește încet, ca și cum ar fi tras de mână. */
function lift(exit: number, distance: number): number {
  return distance * exit * exit * (1.6 - 0.6 * exit);
}

/**
 * Drumul florii care iese: întâi tulpina urcă prin gura vazei și abia după ce a ieșit toată
 * pleacă în lateral. Altfel ar trece prin sticlă.
 */
export function leavePath({ head, neck, foot }: FlowerPose, exit: number) {
  if (exit <= 0) return { x: 0, y: 0, turn: 0 };
  const up = lift(exit, 1260);
  const stemLength = foot.y - neck.y + 30;
  const past = Math.max(0, up - stemLength);
  const side = Math.sign(head.x - NECK.x) || 1;
  return {
    x: (NECK.x - foot.x) * clamp01(up / stemLength) + side * past * 0.42,
    y: -up,
    turn: side * 0.0004 * past,
  };
}

export function greeneryPose(
  { slot, tilt, exit }: Pick<Stem, "slot" | "tilt" | "exit">,
  gather = 0,
) {
  const place = GREENERY_SLOTS[slot] ?? { tilt: 0, scale: 0.7 };
  const turn = toRadians(place.tilt * (1 - 0.15 * gather)) + tilt;
  const up = lift(exit, 1250);
  const length = 280 - 40 * gather; // cât coboară tulpina sub gura vazei
  return {
    x: NECK.x + place.tilt * 0.8,
    y: NECK.y + 70 * gather,
    turn,
    up,
    length,
    scale: place.scale,
    // Cât se curbează tulpina, ca să ajungă în apă, nu prin peretele vazei.
    bend:
      (Math.tan(turn) * length - place.tilt * (1.7 - 0.8 * gather)) * (1 - clamp01(up / length)),
  };
}

/** Mărimea la care se desenează o poză, ca latura ei mare să fie maxSide. */
export function fitSize(image: { width: number; height: number }, maxSide: number) {
  const ratio = maxSide / Math.max(image.width, image.height);
  return { width: image.width * ratio, height: image.height * ratio };
}

interface Point {
  x: number;
  y: number;
}

/**
 * Floarea de sub deget: cea mai apropiată, dintre cele destul de aproape. minRadius mărește
 * zona de atingere a florilor desenate mic, pe telefon.
 */
export function findFlower(flowers: Stem[], point: Point, minRadius = 0): Stem | undefined {
  let found: Stem | undefined;
  let nearest = Infinity;
  for (const stem of flowers) {
    const { head } = flowerPose(stem);
    const distance = Math.hypot(point.x - head.x, point.y - head.y);
    if (distance < Math.max(stem.look.maxSide * 0.54, minRadius) && distance < nearest) {
      found = stem;
      nearest = distance;
    }
  }
  return found;
}

/** Verdeața este lungă și subțire, deci o căutăm după direcție, pornind din gura vazei. */
export function findGreenery(greenery: Stem[], point: Point): Stem | undefined {
  if (point.y > NECK.y - 60) return undefined;
  const angle = (Math.atan2(point.x - NECK.x, NECK.y - point.y) * 180) / Math.PI;
  const aside = ({ slot }: Stem) => Math.abs(angle - (GREENERY_SLOTS[slot]?.tilt ?? Infinity));
  return greenery.filter((stem) => aside(stem) < 6).sort((a, b) => aside(a) - aside(b))[0];
}
