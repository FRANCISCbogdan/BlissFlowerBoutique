import { LEVELS, type FieldSettings } from "./settings";

/*
 * Așezarea câmpului: unde stă fiecare floare și ce imagine are. Fără Three.js.
 *
 * Numerele „la întâmplare” pornesc mereu de la aceeași valoare, deci câmpul iese la fel la
 * fiecare încărcare. ATENȚIE: ordinea apelurilor random() face parte din rezultat. Un apel în
 * plus sau în minus mută toate florile care urmează.
 */

export interface Flower {
  isLeaf: boolean;
  x: number;
  z: number;
  /** Nivelul la care ajunge floarea. */
  top: number;
  scale: number;
  /** Distanța până la centrul logo-ului. */
  radius: number;
  /** Umple un gol sau stă în cascadă, deci poate privi în orice direcție. */
  isFiller: boolean;
  /** Face parte din cascada din față. */
  isCascade: boolean;
  /** Decalajul legănatului, ca florile să nu se miște la unison. */
  phase: number;
}

/** O floare gata de desenat: și ce imagine folosește din foaia cale.webp (5 coloane, 3 rânduri). */
export interface PlacedFlower extends Flower {
  column: number;
  row: number;
  /** -1 = imaginea în oglindă. */
  flip: 1 | -1;
  tilt: number;
  /** Cât din tulpină se desenează. Cele acoperite au tulpina scurtă: mai puțini pixeli de desenat. */
  stem: number;
}

const SEED = 7;
const FULL_TURN = 6.283;
const COLUMNS = 5;

/** Imaginile din foaie, după direcția în care privește floarea. De la 10 în sus sunt frunze. */
const FACING_FRONT = [0, 1, 2, 7, 0, 1, 2, 8, 9];
const FACING_LEFT = [4, 2, 6, 9];
const FACING_RIGHT = [3, 1, 5, 8];
const FIRST_LEAF = 10;
const LEAF_COUNT = 3;

function createRandom(seed: number) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

type Random = () => number;

function createFlower(
  random: Random,
  radius: number,
  angle: number,
  top: number,
  scale: number,
): Flower {
  // Două valori nefolosite din prototip. Rămân, ca să nu se schimbe șirul (vezi mai sus).
  random();
  random();
  return {
    isLeaf: false,
    x: Math.sin(angle) * radius,
    z: Math.cos(angle) * radius,
    top,
    scale,
    radius,
    isFiller: false,
    isCascade: false,
    phase: random() * 6.28,
  };
}

/** Florile de bază, în cercuri în jurul logo-ului, mai scunde în față. */
function addRings(flowers: Flower[], random: Random, { rings }: FieldSettings) {
  for (const [ringRadius, count] of rings) {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * FULL_TURN + ringRadius * 7 + (random() - 0.5) * 0.25;
      const radius = ringRadius + (random() - 0.5) * 0.14;
      const front = Math.cos(angle);
      const side = Math.abs(Math.sin(angle));
      if (front * radius > 1.5) continue;
      const outside = Math.max(0, radius - 1);
      let top =
        LEVELS.ring +
        (random() - 0.5) * 0.17 +
        (front < 0 ? -0.1 - 0.14 * radius : 0) +
        side * side * outside * 0.5 -
        (front > 0 ? front * radius * 0.2 : 0);
      top += (random() - 0.5) * 0.1;
      flowers.push(createFlower(random, radius, angle, top, 0.37 + random() * 0.1));
    }
  }
}

function addLeaf(
  flowers: Flower[],
  random: Random,
  x: number,
  z: number,
  top: number,
  scale: number,
) {
  const leaf = createFlower(random, Math.hypot(x, z), Math.atan2(x, z), top, scale);
  flowers.push({ ...leaf, isLeaf: true });
}

/** Frunze mai jos, între florile de bază. */
function addBaseLeaves(flowers: Flower[], random: Random, { leaves }: FieldSettings) {
  for (let i = 0; i < leaves.base; i++) {
    const angle = random() * FULL_TURN;
    const radius = 0.35 + random() * 1.3;
    const z = Math.cos(angle) * radius;
    const x = Math.sin(angle) * radius;
    if (z > 1.45) continue;
    const top =
      LEVELS.leaf - Math.max(0, z) * 0.2 - (z < 0 ? 0.12 * radius + 0.1 : 0) + random() * 0.14;
    addLeaf(flowers, random, x, z, top, 0.44 + random() * 0.14);
  }
}

/** Rânduri pe toată lățimea, doar unde este loc între florile de bază. */
function addFillers(flowers: Flower[], random: Random, settings: FieldSettings) {
  const { halfWidth, fillerGap } = settings;
  const isFree = (x: number, z: number, distance: number) =>
    flowers.every(
      (flower) =>
        flower.isLeaf || (flower.x - x) ** 2 + ((flower.z - z) * 0.8) ** 2 > distance * distance,
    );

  for (let gridZ = -1.7; gridZ < 1.5; gridZ += fillerGap.z) {
    for (let gridX = -halfWidth; gridX < halfWidth; gridX += fillerGap.x) {
      const x = gridX + (random() - 0.5) * 0.2;
      const z = gridZ + (random() - 0.5) * 0.2;
      const beyondLogo = Math.max(0, Math.abs(x) - 1.05);
      if (!isFree(x, z, 0.15)) continue;
      // În dreptul logo-ului rămân joase, ca să se citească; pe laterale urcă.
      const variation = (random() - 0.5) * (beyondLogo > 0 ? 0.46 : 0.24);
      const top =
        LEVELS.filler +
        Math.min(0.3, beyondLogo * 0.3) +
        variation -
        (z > 0 ? z * 0.24 : beyondLogo > 0 ? 0.05 : 0.24);
      const scale = 0.35 + random() * 0.13;
      const flower = createFlower(random, Math.hypot(x, z), Math.atan2(x, z), top, scale);
      flowers.push({ ...flower, isFiller: true });
    }
  }
}

/** Cascada din față: din ce în ce mai jos, până sub marginea ecranului. */
function addCascade(flowers: Flower[], random: Random, { halfWidth, cascade }: FieldSettings) {
  for (let row = 0; row < cascade.rows; row++) {
    for (let gridX = -halfWidth; gridX < halfWidth; gridX += cascade.gapX) {
      const flower = createFlower(random, 0, 0, 0, 0.37 + random() * 0.13);
      const x = gridX + (row % 2) * 0.14 + (random() - 0.5) * 0.17;
      const z = cascade.z + row * 0.045 + random() * 0.07;
      const top = cascade.top - row * 0.165 + (random() - 0.5) * 0.17;
      const radius = Math.hypot(x, z);
      flowers.push({ ...flower, x, z, top, radius, isFiller: true, isCascade: true });
    }
  }
}

function addOuterLeaves(flowers: Flower[], random: Random, settings: FieldSettings) {
  const { halfWidth, leaves, frontLeafDrop } = settings;
  for (let i = 0; i < leaves.front; i++) {
    const x = (random() - 0.5) * 2 * halfWidth;
    const z = 0.45 + random() * 1.15;
    const top = LEVELS.frontLeaf - random() * frontLeafDrop;
    addLeaf(flowers, random, x, z, top, 0.48 + random() * 0.17);
  }
  for (let i = 0; i < leaves.sides; i++) {
    const x = (random() < 0.5 ? -1 : 1) * (1.2 + random() * 2.6);
    const z = -1.4 + random() * 2.4;
    const top = LEVELS.sideLeaf + random() * 0.3 - random() * 0.3;
    addLeaf(flowers, random, x, z, top, 0.46 + random() * 0.14);
  }
}

/** Alege imaginea: florile de pe margini privesc spre logo. */
function pickSprite({ isLeaf, isFiller, x }: Flower, random: Random) {
  if (isLeaf) return FIRST_LEAF + Math.floor(random() * LEAF_COUNT);
  const facesFront = isFiller && random() < 0.6;
  const options =
    facesFront || Math.abs(x) <= 0.55 ? FACING_FRONT : x < 0 ? FACING_RIGHT : FACING_LEFT;
  return options[Math.floor(random() * options.length)];
}

function placeFlower(flower: Flower, random: Random): PlacedFlower {
  const { isLeaf, isCascade, x, z } = flower;
  const sprite = pickSprite(flower, random);
  const isMirrored = (random() < 0.5 && Math.abs(x) < 0.55) || (isLeaf && random() < 0.5);
  return {
    ...flower,
    column: sprite % COLUMNS,
    row: 2 - Math.floor(sprite / COLUMNS),
    flip: isMirrored ? -1 : 1,
    stem: isCascade || (isLeaf && z > 0.9) ? 1 : z > 0.25 ? 0.8 : 0.3,
    tilt: (random() - 0.5) * 0.16,
  };
}

/**
 * Construiește câmpul. Florile ies ordonate din spate în față: sunt imagini transparente,
 * deci cele din față trebuie desenate ultimele, peste celelalte.
 */
export function buildField(settings: FieldSettings): PlacedFlower[] {
  const random = createRandom(SEED);
  const flowers: Flower[] = [];
  addRings(flowers, random, settings);
  addBaseLeaves(flowers, random, settings);
  addFillers(flowers, random, settings);
  addCascade(flowers, random, settings);
  addOuterLeaves(flowers, random, settings);
  flowers.sort((a, b) => a.z - b.z);
  return flowers.map((flower) => placeFlower(flower, random));
}
