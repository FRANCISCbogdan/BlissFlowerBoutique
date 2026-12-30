import { startCanvasLoop } from "@/components/vase/canvasLoop";

/* Calele și frunzele care cresc o dată în jurul pozei de la „Despre noi”. */

/** 12 cadre de 220 × 440, unul lângă altul, de la boboc la cală deschisă. */
const CALLA = { src: "/img/vaza/cala-creste.webp", width: 220, height: 436, frames: 12 };
const LEAVES = ["/img/vaza/frunza0.webp", "/img/vaza/frunza1.webp", "/img/vaza/frunza2.webp"];
/** Cât din frunză se desenează, de sus: mai jos se vede codița. */
const LEAF_KEEP = 0.7;

export const BLOOMING_IMAGES = [CALLA.src, ...LEAVES];
/** După atâtea secunde totul a crescut. */
const DURATION = 6.5;
/** Pornește când se vede o parte din desen, nu doar marginea lui de sus. */
const START_RATIO = 0.15;

/** x și height sunt părți din lățimea, respectiv înălțimea desenului; delay, din durată. */
const CALLAS = [
  { x: 0.17, height: 0.94, flip: 1, delay: 0 },
  { x: 0.27, height: 0.7, flip: -1, delay: 0.18 },
  { x: 0.11, height: 0.6, flip: 1, delay: 0.34 },
  { x: 0.36, height: 0.45, flip: 1, delay: 0.46 },
  { x: 0.84, height: 0.98, flip: -1, delay: 0.1 },
  { x: 0.74, height: 0.74, flip: 1, delay: 0.26 },
  { x: 0.9, height: 0.63, flip: -1, delay: 0.4 },
  { x: 0.65, height: 0.46, flip: -1, delay: 0.54 },
  { x: 0.45, height: 0.32, flip: -1, delay: 0.62 },
  { x: 0.56, height: 0.3, flip: 1, delay: 0.7 },
].sort((a, b) => b.height - a.height); // cele înalte stau în spate

interface Leaf {
  x: number;
  height: number;
  /** Înclinarea finală, în grade. */
  tilt: number;
  /** Care dintre cele trei poze. */
  image: number;
  delay: number;
}
const BACK_LEAVES: Leaf[] = [
  { x: 0.1, height: 0.62, tilt: -13, image: 0, delay: 0.05 },
  { x: 0.22, height: 0.76, tilt: -7, image: 2, delay: 0.12 },
  { x: 0.33, height: 0.58, tilt: 8, image: 1, delay: 0.3 },
  { x: 0.9, height: 0.64, tilt: 13, image: 0, delay: 0.08 },
  { x: 0.79, height: 0.8, tilt: 7, image: 2, delay: 0.2 },
  { x: 0.68, height: 0.56, tilt: -8, image: 1, delay: 0.36 },
];
const FRONT_LEAVES: Leaf[] = [
  { x: 0.15, height: 0.42, tilt: -14, image: 1, delay: 0.5 },
  { x: 0.29, height: 0.35, tilt: 11, image: 0, delay: 0.58 },
  { x: 0.86, height: 0.43, tilt: 14, image: 1, delay: 0.52 },
  { x: 0.72, height: 0.34, tilt: -11, image: 0, delay: 0.6 },
  { x: 0.4, height: 0.27, tilt: -10, image: 2, delay: 0.68 },
  { x: 0.61, height: 0.27, tilt: 10, image: 2, delay: 0.72 },
  { x: 0.505, height: 0.22, tilt: 3, image: 0, delay: 0.8 },
  { x: 0.07, height: 0.33, tilt: -16, image: 0, delay: 0.62 },
  { x: 0.94, height: 0.34, tilt: 16, image: 0, delay: 0.66 },
  { x: 0.22, height: 0.28, tilt: 4, image: 1, delay: 0.7 },
  { x: 0.79, height: 0.27, tilt: -4, image: 0, delay: 0.74 },
];

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
/** Pornește repede și se oprește lin. */
const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

interface BloomingOptions {
  canvas: HTMLCanvasElement;
  images: ReadonlyMap<string, HTMLImageElement>;
  /** Totul este deja crescut: mișcare redusă sau animația a rulat o dată. */
  isGrown: boolean;
  onGrown: () => void;
}

/** Pornește creșterea când desenul intră în ecran. Întoarce oprirea. */
export function createBlooming({ canvas, images, isGrown, onGrown }: BloomingOptions): () => void {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D nu este disponibil.");
  let age = isGrown ? DURATION : 0;

  return startCanvasLoop({
    canvas,
    isStatic: isGrown,
    startRatio: START_RATIO,
    draw: () => drawBlooming(context, images, age),
    step(dt) {
      age += dt;
      if (age < DURATION) return true;
      onGrown();
      return false;
    },
  });
}

function drawBlooming(
  context: CanvasRenderingContext2D,
  images: ReadonlyMap<string, HTMLImageElement>,
  age: number,
) {
  const { canvas } = context;
  // Canvasul este puțin mai lat decât desenul, ca frunzele înclinate de la margini să încapă.
  const width = (canvas.width * 118) / 134;
  const { height } = canvas;
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, height);
  context.translate((canvas.width * 8) / 134, 0);

  const drawLeaf = (leaf: Leaf) => {
    const growth = easeOut(clamp01((age - 0.1 - leaf.delay * 2.2) / 2));
    const image = images.get(LEAVES[leaf.image] ?? "");
    if (growth <= 0 || !image) return;
    const visible = image.height * LEAF_KEEP;
    const leafHeight = Math.min(height * leaf.height, width * 0.62 * leaf.height * 1.35);
    const leafWidth = (leafHeight * image.width) / visible;
    context.save();
    context.translate(leaf.x * width, height + 4);
    context.rotate(((leaf.tilt * Math.PI) / 180) * (0.3 + 0.7 * growth));
    context.translate(0, leafHeight * (1 - growth));
    context.drawImage(
      image,
      0,
      0,
      image.width,
      visible,
      -leafWidth * 0.46,
      -leafHeight,
      leafWidth,
      leafHeight,
    );
    context.restore();
  };

  const drawCalla = ({ x, height: size, flip, delay }: (typeof CALLAS)[number]) => {
    const progress = clamp01((age - 0.3 - delay * 2.2) / 2.3);
    const image = images.get(CALLA.src);
    if (progress <= 0 || !image) return;
    const growth = easeOut(progress);
    // Bobocul se deschide abia după ce tulpina a urcat o treime.
    const opening = clamp01((progress - 0.35) / 0.65);
    const frameX = Math.min(CALLA.frames - 1, Math.floor(opening * 11.99)) * CALLA.width;
    const flowerWidth = Math.min(height * size * 0.49, width * 0.235) * (0.45 + 0.55 * growth);
    const flowerHeight = flowerWidth * 2;
    const top = height - height * size * 0.98 * growth;

    context.save();
    context.translate(x * width, top);
    context.rotate((x - 0.5) * 0.16 * growth);
    context.scale(flip, 1);
    const left = -flowerWidth / 2;
    context.drawImage(
      image,
      frameX,
      0,
      CALLA.width,
      CALLA.height,
      left,
      0,
      flowerWidth,
      flowerHeight * 0.99,
    );
    // Tulpina de sub floare: o fâșie din poză, întinsă până sub marginea de jos.
    context.drawImage(
      image,
      frameX,
      400,
      CALLA.width,
      30,
      left,
      flowerHeight * 0.985,
      flowerWidth,
      Math.max(0, height * 1.1 - top - flowerHeight * 0.985),
    );
    context.restore();
  };

  BACK_LEAVES.forEach(drawLeaf);
  CALLAS.forEach(drawCalla);
  FRONT_LEAVES.forEach(drawLeaf);
}
