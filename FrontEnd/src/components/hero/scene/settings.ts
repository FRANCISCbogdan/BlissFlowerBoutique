/*
 * Reglajul hero-ului. Tot ce ține de viteză, număr de flori, niveluri și lățimea câmpului
 * se schimbă aici, și doar aici.
 *
 * Unitatea de lungime este raza logo-ului: 1 = de la centrul logo-ului până la margine.
 * x = stânga-dreapta, y (nivel) = jos-sus, z = departe-aproape de privitor. Logo-ul stă în 0, 0, 0.
 */

/** Cum se rotește logo-ul. Vitezele sunt în radiani pe secundă; 6,28 = o rotire completă. */
export const ROTATION = {
  /** Unghiul de pornire. 0 = logo-ul privește drept spre noi. */
  startAngle: -0.35,
  /** Viteza în repaus: o rotire la circa 15 secunde. */
  idleSpeed: 0.42,
  /** Cât accelerează scroll-ul: un ecran derulat pe secundă adaugă 9 rad/s. */
  scrollBoost: 9,
  /** Viteza cea mai mare la care poate împinge scroll-ul. */
  maxSpeed: 13,
  /** Cât de repede ajunge la viteza dorită. Mai mare = mai nervos. */
  response: 5.5,
  /** Cât de repede se stinge impulsul din scroll. */
  boostResponse: 7,
};

/** Fiecare floare este un arc: logo-ul o împinge, tulpina o trage înapoi. */
export const SPRING = {
  /** Cât de tare trage tulpina înapoi. Mai mare = flori mai rigide. */
  stiffness: 46,
  /** Cât de repede se liniștește floarea. Mai mic = se leagănă mai mult. */
  damping: 5.2,
  /** Cât de tare împinge logo-ul. */
  push: 230,
  /** Legănatul ușor din repaus, pe x și pe z. */
  swayX: 0.35,
  swayZ: 0.3,
};

/** Un cerc de flori în jurul logo-ului: raza și câte flori are. */
type Ring = readonly [radius: number, count: number];

export interface FieldSettings {
  /** Cât se întinde câmpul la stânga și la dreapta logo-ului. */
  halfWidth: number;
  /** Cercurile de bază, dinăuntru în afară. */
  rings: readonly Ring[];
  /** Frunze între florile de bază, în fața câmpului și pe laterale. */
  leaves: { base: number; front: number; sides: number };
  /** Distanța dintre florile care umplu golurile. Mai mică = mai multe flori. */
  fillerGap: { x: number; z: number };
  /**
   * Rândurile din față, care coboară până sub marginea ecranului.
   * `top` și `z` spun de unde pornește primul rând.
   */
  cascade: { rows: number; gapX: number; z: number; top: number };
  /** Cât de jos pot ajunge frunzele din față. */
  frontLeafDrop: number;
}

const wide: FieldSettings = {
  halfWidth: 3.9,
  rings: [
    [0.3, 5],
    [0.55, 9],
    [0.8, 13],
    [1.05, 18],
    [1.3, 22],
    [1.55, 26],
    [1.85, 30],
    [2.2, 32],
  ],
  leaves: { base: 140, front: 120, sides: 90 },
  fillerGap: { x: 0.27, z: 0.29 },
  cascade: { rows: 5, gapX: 0.27, z: 1.08, top: -1.1 },
  frontLeafDrop: 0.8,
};

/** Un câmp pentru fiecare formă de ecran. HeroCanvas alege care se construiește. */
export const FIELDS = {
  /** Telefon ținut drept: îngust, dar cu multe rânduri în jos. */
  narrow: {
    halfWidth: 1.75,
    rings: [
      [0.3, 5],
      [0.55, 10],
      [0.8, 16],
      [1.05, 21],
      [1.3, 25],
      [1.55, 22],
    ],
    leaves: { base: 85, front: 70, sides: 0 },
    fillerGap: { x: 0.25, z: 0.3 },
    cascade: { rows: 14, gapX: 0.24, z: 0.98, top: -0.98 },
    frontLeafDrop: 2.1,
  },
  /** Laptop, monitor obișnuit, tabletă. */
  wide,
  /** Monitor foarte lat sau telefon ținut orizontal: același câmp, mai întins. */
  ultrawide: { ...wide, halfWidth: 4.7 },
} satisfies Record<string, FieldSettings>;

export type FieldKind = keyof typeof FIELDS;

/** Înălțimea la care ajung florile și frunzele. 0 = centrul logo-ului, -1 = marginea lui de jos. */
export const LEVELS = {
  /** Florile din cercuri. */
  ring: -0.75,
  /** Florile care umplu golurile. Lângă logo rămân joase, ca numele să se citească. */
  filler: -0.84,
  /** Frunzele dintre florile de bază. */
  leaf: -0.84,
  /** Frunzele din față și de pe laterale. */
  frontLeaf: -1.15,
  sideLeaf: -0.78,
};

/** Metalul logo-ului și lumina din jurul lui. */
export const METAL = {
  color: 0xf2eff5,
  /**
   * 0 = oglindă, 1 = mat. Prototipul are 0.09, dar cu three r170. Versiunea r188 calculează altfel
   * reflexiile, iar 0.07 este valoarea cea mai apropiată.
   */
  roughness: 0.07,
  /** Lumina proprie: ridică zonele întunecate, ca logo-ul să nu se piardă pe mov. */
  emissive: 0x4d4560,
  /** Cât de puternice sunt reflexiile. 1 = ca în imaginea reflexii.jpg. */
  reflections: 1,
  /** Luminozitatea întregului logo. */
  exposure: 1,
};

/** Rezoluția de desenare. Scade singură dacă telefonul nu ține pasul. */
export const QUALITY = {
  maxPixelRatio: { mobile: 1.75, desktop: 2 },
  /** Verificăm media după atâtea cadre. */
  sampleFrames: 60,
  /** Peste atâtea secunde pe cadru (sub ~46 de cadre pe secundă), scădem rezoluția. */
  slowFrame: 0.0215,
  /** Cu cât înmulțim rezoluția la fiecare scădere. Nu coboară sub 1. */
  step: 0.82,
};
