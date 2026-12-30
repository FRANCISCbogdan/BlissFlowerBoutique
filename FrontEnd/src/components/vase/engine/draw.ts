import {
  fitSize,
  fitView,
  flowerPose,
  greeneryPose,
  leavePath,
  wrapStages,
  type FlowerPose,
} from "./geometry";
import type { Bouquet, Stem } from "./motion";
import {
  FLOWER_SLOTS,
  GLASS,
  PAPER,
  SHADOW,
  STEM_LINES,
  TABLE_SHADOW,
  TWIG_LINES,
} from "./settings";
import { shadowKey, type Shadows } from "./shadows";

type Context = CanvasRenderingContext2D;
type Images = ReadonlyMap<string, HTMLImageElement>;

/** Cât de sus încep frunzele, deasupra gurii vazei. */
const LEAVES_LIFT = 66;

/** Pozele ambalajului ales. */
export interface Paper {
  back: string;
  front: string;
}

/**
 * Un cadru întreg. Ordinea straturilor contează: hârtia din spate, spatele vazei, verdeața,
 * tulpinile, fața vazei, capetele florilor, hârtia din față. Altfel tulpinile par în afara sticlei.
 */
export function drawVase(
  context: Context,
  bouquet: Bouquet,
  images: Images,
  shadows: Shadows,
  paper?: Paper,
) {
  const { width, height } = context.canvas;
  const { scale, x, y } = fitView(width, height);
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, width, height);
  context.setTransform(scale, 0, 0, scale, x * scale, y * scale);
  const { glassAlpha, glassDrop, gather, back, front } = wrapStages(bouquet.wrap);

  // Florile de sus sunt mai în spate.
  const flowers = [...bouquet.flowers].sort((a, b) => slotY(a) - slotY(b));

  drawTableShadow(context, Math.max(glassAlpha, front), front);
  if (paper) drawPaper(context, images.get(paper.back), back, 260);
  drawGlass(context, images.get(GLASS.back), glassAlpha, glassDrop);
  for (const stem of bouquet.greenery) drawGreenery(context, stem, gather, images);
  for (const stem of flowers) {
    withFlower(context, stem, gather, (pose) => drawStem(context, pose, stem.look.stemWidth));
  }
  drawGlass(context, images.get(GLASS.front), glassAlpha, glassDrop);
  for (const stem of flowers) {
    withFlower(context, stem, gather, (pose) =>
      drawHead(context, stem, pose, images, shadows, scale),
    );
  }
  // Fața stă puțin mai jos decât spatele, ca funda să acopere tulpinile.
  if (paper) drawPaper(context, images.get(paper.front), front, 300, 34);
}

const slotY = ({ slot }: Stem) => FLOWER_SLOTS[slot]?.y ?? 0;

/** Mută desenul pe drumul florii: tulpina și capul ei se mișcă împreună, dar pe straturi diferite. */
function withFlower(
  context: Context,
  stem: Stem,
  gather: number,
  draw: (pose: FlowerPose) => void,
) {
  const pose = flowerPose(stem, gather);
  const path = leavePath(pose, stem.exit);
  context.save();
  context.translate(pose.neck.x + path.x, pose.neck.y + path.y);
  context.rotate(path.turn);
  context.translate(-pose.neck.x, -pose.neck.y);
  draw(pose);
  context.restore();
}

function drawStem(context: Context, { head, neck, foot }: FlowerPose, thickness: number) {
  context.lineCap = "round";
  for (const { color, width, shift } of STEM_LINES) {
    const aside = thickness * shift;
    context.strokeStyle = color;
    context.lineWidth = thickness * width;
    context.beginPath();
    context.moveTo(foot.x + aside, foot.y);
    context.bezierCurveTo(
      neck.x + (foot.x - neck.x) * 0.35 + aside,
      neck.y + (foot.y - neck.y) * 0.3,
      neck.x + (neck.x - foot.x) * 0.25 + aside,
      neck.y - 150,
      head.x + aside,
      head.y + 20,
    );
    context.stroke();
  }
}

function drawHead(
  context: Context,
  { look }: Stem,
  { head, tilt }: FlowerPose,
  images: Images,
  shadows: Shadows,
  scale: number,
) {
  const image = images.get(look.src);
  if (!image) return;
  context.translate(head.x, head.y);
  context.rotate(tilt);

  const shadow = shadows.get(shadowKey(look));
  if (shadow) {
    // Umbra are deja mărimea ecranului, deci scoatem scara. Cade mereu în jos, oricum e rotită floarea.
    const { a, b, c, d, e, f } = context.getTransform();
    context.save();
    context.setTransform(a / scale, b / scale, c / scale, d / scale, e, f + SHADOW.offsetY * scale);
    context.drawImage(shadow, -shadow.width / 2, -shadow.height / 2);
    context.restore();
  }

  const { width, height } = fitSize(image, look.maxSide);
  const { keep, stemOffset } = look;
  context.drawImage(
    image,
    0,
    0,
    image.width,
    image.height * keep,
    -width / 2 - stemOffset * width,
    -height / 2,
    width,
    height * keep,
  );
}

/** Frunzele încep deasupra gurii vazei; mai jos este doar o tulpină subțire, desenată. */
function drawGreenery(context: Context, stem: Stem, gather: number, images: Images) {
  const image = images.get(stem.look.src);
  if (!image) return;
  const { maxSide, keep, stemOffset, stemWidth } = stem.look;
  const { x, y, turn, up, length, scale, bend } = greeneryPose(stem, gather);
  const { width, height } = fitSize(image, maxSide * scale);

  context.save();
  context.translate(x, y);
  context.rotate(turn);
  context.translate(0, -up);
  context.lineCap = "round";
  for (const line of TWIG_LINES) {
    context.strokeStyle = line.color;
    context.lineWidth = stemWidth * line.width;
    context.beginPath();
    context.moveTo(0, -LEAVES_LIFT - 8);
    context.lineTo(0, -4);
    context.quadraticCurveTo(bend * 0.18, length * 0.42, bend, length);
    context.stroke();
  }
  context.drawImage(
    image,
    0,
    0,
    image.width,
    image.height * keep,
    -width / 2 - stemOffset * width,
    -height * keep - LEAVES_LIFT + 2,
    width,
    height * keep,
  );
  context.restore();
}

function drawGlass(
  context: Context,
  image: HTMLImageElement | undefined,
  alpha: number,
  drop: number,
) {
  if (!image || alpha <= 0) return;
  context.save();
  context.globalAlpha = alpha;
  context.drawImage(image, GLASS.x, GLASS.y + drop, GLASS.width, GLASS.height);
  context.restore();
}

/** Hârtia urcă de jos (rise) și se desface până la mărimea ei. */
function drawPaper(
  context: Context,
  image: HTMLImageElement | undefined,
  progress: number,
  rise: number,
  lower = 0,
) {
  if (!image || progress <= 0) return;
  context.save();
  context.globalAlpha = Math.min(1, progress * 2.2);
  context.translate(PAPER.x, PAPER.y + lower + rise * (1 - progress));
  context.scale((0.55 + 0.45 * progress) * PAPER.scale, (0.7 + 0.3 * progress) * PAPER.scale);
  context.drawImage(image, -image.width / 2, -PAPER.anchorY);
  context.restore();
}

function drawTableShadow(context: Context, strength: number, lift: number) {
  const { x, y, radiusX, radiusY, color } = TABLE_SHADOW;
  const gradient = context.createRadialGradient(0, 0, 0, 0, 0, 1);
  gradient.addColorStop(0, `rgba(${color}, ${0.34 * strength})`);
  gradient.addColorStop(1, `rgba(${color}, 0)`);
  context.save();
  context.translate(x, y - 30 * lift);
  context.scale(radiusX, radiusY);
  context.fillStyle = gradient;
  context.fillRect(-1, -1, 2, 2);
  context.restore();
}
