import type { BouquetItem, StemCounts, StemKind, StemSize } from "../types/bouquet";
import { MAX_STEMS } from "./config";

/*
 * Unde stă fiecare fir. Funcție pură: aceeași compoziție dă mereu același aranjament,
 * în orice ordine ai apăsat. Unitatea este procentul din latura scenei, care e pătrată;
 * (0, 0) este centrul scenei, iar y crește în jos.
 *
 * Valorile „cu ambalajul întreg” țin de desenul din public/img/ambalaje (ramă 400 x 400):
 * florile au voie în cercul cu centrul la (200, 165) și raza 140.
 */
export const BLOOM_CENTER_Y = -8.75;
export const BLOOM_RADIUS = 35;
/** Până unde pot ajunge vârfurile frunzelor, tot în fața ambalajului din spate. */
export const LEAF_REACH = 39;

const RELATIVE_RADIUS: Record<StemSize, number> = { mic: 0.62, mediu: 0.85, mare: 1.1 };
const SIZE_ORDER: Record<StemSize, number> = { mare: 0, mediu: 1, mic: 2 };

/** Unghiul după care cresc semințele la floarea-soarelui: umple cercul uniform. */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const GOLDEN_FRACTION = (Math.sqrt(5) - 1) / 2;

const SPIRAL_DENSITY = 0.92;
/** Două flori se ating la 82% din distanța dintre margini: petalele se suprapun puțin. */
const CLOSENESS = 0.82;
const SETTLE_STEPS = 80;
const PULL_TO_CENTER = 0.985;
const GAP_ROUNDS = 24;
/** Golurile mai mici de atât (față de o floare mică) nu se văd: petalele le acoperă. */
const ACCEPTED_GAP = 0.2;
const GAP_NEIGHBOURS = 3;
/** La puține fire, floarea nu crește peste atât. */
const MAX_FLOWER_SCALE = BLOOM_RADIUS * 0.75;
/** Buchetul cu un fir are 70% din mărimea celui plin. */
const MIN_GROWTH = 0.7;

const LEAF_RADIUS = 13;
const LEAF_FAN = (220 * Math.PI) / 180; // frunzele stau sus și în lateral, nu sub flori
const LEAF_PEEK = 7; // cât ies vârfurile de sub flori
const LEAF_DEPTHS = [0, 0.35, 0.6]; // cu puține flori, unele frunze stau mai spre centru
const MAX_TILT = 18;

export interface Stem {
  /** Stabil: „trandafir-alb:0”, „trandafir-alb:1”... */
  id: string;
  slug: string;
  image: string;
  kind: StemKind;
  size: StemSize;
  copy: number;
}

export interface PlacedStem extends Stem {
  x: number;
  y: number;
  radius: number;
  /** Grade. */
  rotate: number;
  /** Ordinea de suprapunere: mai mare = mai în față. */
  layer: number;
}

export interface Arrangement {
  stems: PlacedStem[];
  /** Cât din mărimea întreagă au ambalajul și tot buchetul. */
  growth: number;
}

/** Desface compoziția în fire. Plus adaugă ultima copie, minus tot pe ea o scoate. */
export function listStems(counts: StemCounts, items: BouquetItem[]): Stem[] {
  return items.flatMap((item) =>
    Array.from({ length: counts[item.slug] ?? 0 }, (_, copy) => ({
      id: `${item.slug}:${copy}`,
      slug: item.slug,
      image: item.images[copy % item.images.length] ?? item.images[0],
      kind: item.kind,
      size: item.size,
      copy,
    })),
  );
}

export function arrangeBouquet(stems: Stem[]): Arrangement {
  const growth = growthFor(stems.length);
  const flowers = placeFlowers(stems.filter((stem) => stem.kind === "floare").sort(byPlace));
  const flowersReach = Math.max(0, ...flowers.map(reach));
  const leaves = placeLeaves(
    stems.filter((stem) => stem.kind === "verdeata").sort(byPlace),
    flowersReach,
  );

  return {
    growth,
    stems: [...leaves, ...flowers].map((stem) => ({
      ...stem,
      x: round(stem.x * growth),
      y: round((stem.y + BLOOM_CENTER_Y) * growth),
      radius: round(stem.radius * growth),
      rotate: round(stem.rotate),
    })),
  };
}

/** Florile mari primele, deci spre centru. La aceeași mărime, soiurile alternează. */
function byPlace(a: Stem, b: Stem): number {
  return (
    SIZE_ORDER[a.size] - SIZE_ORDER[b.size] ||
    a.copy - b.copy ||
    (a.slug < b.slug ? -1 : Number(a.slug > b.slug))
  );
}

function placeFlowers(stems: Stem[]): PlacedStem[] {
  let usedArea = 0;
  const placed = stems.map((stem, index): PlacedStem => {
    const radius = RELATIVE_RADIUS[stem.size];
    const area = radius * radius;
    const distance = index === 0 ? 0 : Math.sqrt(usedArea + area / 2) * SPIRAL_DENSITY;
    const angle = index * GOLDEN_ANGLE - Math.PI / 2;
    usedArea += area;
    return {
      ...stem,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      radius,
      rotate: tilt(stem.id),
      layer: stems.length - index + MAX_STEMS,
    };
  });

  settle(placed);
  closeGaps(placed);
  centerInCircle(placed);

  const scale = Math.min(MAX_FLOWER_SCALE, BLOOM_RADIUS / Math.max(1e-6, ...placed.map(reach)));
  return placed.map((stem) => ({
    ...stem,
    x: stem.x * scale,
    y: stem.y * scale,
    radius: stem.radius * scale,
  }));
}

/** Împinge florile prea apropiate și le strânge spre centru. Schimbă lista primită. */
function settle(placed: PlacedStem[]): void {
  for (let step = 0; step < SETTLE_STEPS; step++) {
    for (const [index, a] of placed.entries()) {
      for (const b of placed.slice(index + 1)) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy) || 1e-6;
        const wanted = (a.radius + b.radius) * CLOSENESS;
        if (distance >= wanted) continue;
        const push = (wanted - distance) / 2 / distance;
        a.x -= dx * push;
        a.y -= dy * push;
        b.x += dx * push;
        b.y += dy * push;
      }
    }
    for (const stem of placed) {
      stem.x *= PULL_TO_CENTER;
      stem.y *= PULL_TO_CENTER;
    }
  }
}

/** Caută cel mai mare gol din interior și apropie de el florile vecine. Schimbă lista primită. */
function closeGaps(placed: PlacedStem[]): void {
  if (placed.length <= GAP_NEIGHBOURS) return;
  for (let round = 0; round < GAP_ROUNDS; round++) {
    const gap = largestGap(placed);
    if (gap.size <= RELATIVE_RADIUS.mic * ACCEPTED_GAP) return;
    const nearest = [...placed]
      .sort((a, b) => edgeDistance(a, gap.x, gap.y) - edgeDistance(b, gap.x, gap.y))
      .slice(0, GAP_NEIGHBOURS);
    for (const stem of nearest) {
      const distance = Math.hypot(gap.x - stem.x, gap.y - stem.y);
      const move = gap.size / 2 / distance;
      stem.x += (gap.x - stem.x) * move;
      stem.y += (gap.y - stem.y) * move;
    }
  }
}

function largestGap(placed: PlacedStem[]): { x: number; y: number; size: number } {
  const rings = 10;
  const spokes = 24;
  const edge = Math.max(...placed.map((stem) => Math.hypot(stem.x, stem.y))) * 0.9;
  const largest = { x: 0, y: 0, size: 0 };
  for (let ring = 0; ring <= rings; ring++) {
    for (let spoke = 0; spoke < spokes; spoke++) {
      const angle = (spoke / spokes) * 2 * Math.PI;
      const x = Math.cos(angle) * edge * (ring / rings);
      const y = Math.sin(angle) * edge * (ring / rings);
      const size = Math.min(...placed.map((stem) => edgeDistance(stem, x, y)));
      if (size > largest.size) Object.assign(largest, { x, y, size });
    }
  }
  return largest;
}

/** Cât mai e de la un punct până la marginea florii; negativ = punctul este acoperit. */
function edgeDistance(stem: PlacedStem, x: number, y: number): number {
  return Math.hypot(x - stem.x, y - stem.y) - stem.radius;
}

/** Mută grupul astfel încât marginile lui să fie la fel de departe de centru. */
function centerInCircle(placed: PlacedStem[]): void {
  if (placed.length === 0) return;
  const middle = (axis: "x" | "y") =>
    (Math.min(...placed.map((stem) => stem[axis] - stem.radius)) +
      Math.max(...placed.map((stem) => stem[axis] + stem.radius))) /
    2;
  const [dx, dy] = [middle("x"), middle("y")];
  for (const stem of placed) {
    stem.x -= dx;
    stem.y -= dy;
  }
}

/** Frunzele stau în evantai, în spatele florilor, cu vârful în afară. */
function placeLeaves(stems: Stem[], flowersReach: number): PlacedStem[] {
  const tip = Math.min(LEAF_REACH, Math.max(LEAF_RADIUS * 1.6, flowersReach + LEAF_PEEK));
  const emptiness = 1 - flowersReach / BLOOM_RADIUS;

  return stems.map((stem, index) => {
    const turn = (0.5 + index * GOLDEN_FRACTION) % 1;
    const angle = -Math.PI / 2 + (turn - 0.5) * LEAF_FAN;
    const depth = LEAF_DEPTHS[index % LEAF_DEPTHS.length] ?? 0;
    const distance = (tip - LEAF_RADIUS) * (1 - depth * emptiness);
    return {
      ...stem,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      radius: LEAF_RADIUS,
      rotate: (angle * 180) / Math.PI + 90,
      layer: index % MAX_STEMS,
    };
  });
}

function growthFor(total: number): number {
  const progress = Math.min(1, Math.max(0, total - 1) / (MAX_STEMS - 1));
  return round(MIN_GROWTH + (1 - MIN_GROWTH) * Math.sqrt(progress));
}

function reach(stem: PlacedStem): number {
  return Math.hypot(stem.x, stem.y) + stem.radius;
}

/** O înclinare mică, dedusă din id: pare întâmplătoare, dar e mereu aceeași. */
function tilt(id: string): number {
  let hash = 7;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) % 9973;
  return (hash % (2 * MAX_TILT + 1)) - MAX_TILT;
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}
