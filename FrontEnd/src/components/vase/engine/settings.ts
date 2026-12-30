/*
 * Reglajul vazei: locuri, durate și valori implicite. Aici nu se scrie nicio floare anume;
 * poza, mărimea și tăietura unei flori vin din datele ei (BouquetItem.vaseImages).
 *
 * Toate măsurile sunt într-un spațiu de desen fix, 900 × 1200, întins apoi cât canvasul.
 */
export const SPACE = { width: 900, height: 1200 };
/** Mijlocul vazei și înălțimea la care se strâng tulpinile, în gura ei. */
export const NECK = { x: 450, y: 786 };
/** Unde se opresc tulpinile florilor, în apă. */
export const FOOT_Y = 1112;

/** Cele 10 locuri pentru flori: centrul capului și înclinarea, în grade. */
export const FLOWER_SLOTS = [
  { x: 454, y: 276, tilt: -2 },
  { x: 328, y: 322, tilt: -10 },
  { x: 580, y: 318, tilt: 10 },
  { x: 236, y: 436, tilt: -20 },
  { x: 672, y: 432, tilt: 20 },
  { x: 388, y: 440, tilt: -6 },
  { x: 524, y: 436, tilt: 6 },
  { x: 306, y: 556, tilt: -16 },
  { x: 604, y: 558, tilt: 16 },
  { x: 454, y: 572, tilt: 0 },
];

/** Cele 5 locuri pentru verdeață: înclinarea, în grade, și cât din mărimea ei se vede. */
export const GREENERY_SLOTS = [
  { tilt: -27, scale: 0.6 },
  { tilt: -14, scale: 0.7 },
  { tilt: 1, scale: 0.73 },
  { tilt: 14, scale: 0.7 },
  { tilt: 27, scale: 0.6 },
];

/** Cum arată un fir care nu are valori proprii în catalog, după mărimea lui. */
export const DEFAULT_LOOK = {
  floare: {
    maxSide: { mic: 124, mediu: 190, mare: 228 },
    stemWidth: { mic: 8, mediu: 11, mare: 11 },
    cut: [1, 0],
  },
  verdeata: {
    maxSide: { mic: 960, mediu: 1120, mare: 1250 },
    stemWidth: { mic: 7, mediu: 7, mare: 7 },
    // Ultima treime este tulpină goală; motorul o desenează singur, ca să treacă prin gura vazei.
    cut: [0.63, 0],
  },
} as const;

/** În ce ordine se ocupă locurile în constructor: întâi mijlocul, apoi marginile. */
export const FILL_ORDER = {
  floare: [5, 6, 0, 9, 1, 2, 7, 8, 3, 4],
  verdeata: [2, 1, 3, 0, 4],
};

/** Durate, în secunde. */
export const DURATION = {
  leave: 1.25,
  enter: 1.3,
  /** Pauza dintre floarea care a plecat și cea care vine. */
  gap: 0.12,
  /** Între două fire care intră deodată, la „Pune un exemplu”. */
  stagger: 0.17,
  /** Ambalarea, de la vază la buchetul gata. */
  wrap: 1.9,
  /** Vaza de pe prima pagină: până la prima schimbare, între schimbări, după o atingere. */
  firstSwap: 1.6,
  nextSwap: 2.7,
  afterTouch: 4.5,
};

/** Arcurile care readuc floarea la loc: cât trag și cât frânează. */
export const SPRING = {
  tilt: { pull: 52, brake: 5 },
  shift: { pull: 60, brake: 6 },
  /** Balansul de abia văzut, cât vaza stă liniștită. */
  sway: { force: 0.05, speed: 0.9 },
};

/** Umbra de sub fiecare cap de floare. */
export const SHADOW = { color: "#1a082955", blur: 16, offsetY: 7 };
/** Umbra vazei pe masă: ink, transparent spre margine. */
export const TABLE_SHADOW = { x: 450, y: 1162, radiusX: 170, radiusY: 26, color: "36, 16, 47" };

/** Tulpinile, din trei linii suprapuse: margine, corp, lumină. width și shift sunt din grosime. */
export const STEM_LINES = [
  { color: "#33521f", width: 1, shift: 0 },
  { color: "#5f8433", width: 0.72, shift: -0.08 },
  { color: "#a3bd66", width: 0.22, shift: -0.2 },
];
export const TWIG_LINES = [
  { color: "#5b5a2c", width: 1 },
  { color: "#8c8a4a", width: 0.49 },
];

/** Hârtia: spatele și fața au aceeași scară și același punct în care se strâng tulpinile. */
export const PAPER = { x: 450, y: 1010, anchorY: 955, scale: 0.84 };

/** Vaza: două poze la fel de mari, între care stau tulpinile. */
export const GLASS = {
  back: "/img/vaza/vaza-spate.webp",
  front: "/img/vaza/vaza-fata.webp",
  x: 324,
  y: 734,
  width: 252,
  height: 450,
};
