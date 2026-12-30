import { fitSize } from "./geometry";
import type { Look } from "./look";
import { SHADOW } from "./settings";

/** Umbra unei flori, gata estompată. Centrul imaginii este centrul florii. */
export type Shadows = ReadonlyMap<string, HTMLCanvasElement>;

/** Aceeași poză poate avea mărimi diferite la flori diferite, deci are umbre diferite. */
export const shadowKey = ({ src, maxSide, keep }: Look) => `${src}|${maxSide}|${keep}`;

/**
 * Estomparea este partea scumpă a desenului. O facem o dată pentru fiecare floare, la mărimea
 * canvasului, iar la fiecare cadru doar așezăm imaginea gata făcută.
 */
export function createShadows(
  looks: Look[],
  images: ReadonlyMap<string, HTMLImageElement>,
  scale: number,
): Shadows {
  const shadows = new Map<string, HTMLCanvasElement>();
  for (const look of looks) {
    const image = images.get(look.src);
    const key = shadowKey(look);
    if (look.kind === "floare" && image && !shadows.has(key))
      shadows.set(key, createShadow(look, image, scale));
  }
  return shadows;
}

function createShadow({ maxSide, keep }: Look, image: HTMLImageElement, scale: number) {
  const size = fitSize(image, maxSide);
  const [width, height] = [size.width * scale, size.height * scale];
  const blur = SHADOW.blur * scale;
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(width + blur * 4);
  canvas.height = Math.ceil(height + blur * 4);

  const context = canvas.getContext("2d");
  if (!context) return canvas;
  // Floarea se desenează în afara imaginii, iar umbra ei cade înăuntru: rămâne doar umbra.
  const away = canvas.width * 2;
  context.shadowColor = SHADOW.color;
  context.shadowBlur = blur;
  context.shadowOffsetX = away;
  context.drawImage(
    image,
    0,
    0,
    image.width,
    image.height * keep,
    (canvas.width - width) / 2 - away,
    (canvas.height - height) / 2,
    width,
    height * keep,
  );
  return canvas;
}
