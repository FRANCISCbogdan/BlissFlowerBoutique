import {
  DataTexture,
  EquirectangularReflectionMapping,
  FloatType,
  PMREMGenerator,
  RGBAFormat,
  type WebGLRenderer,
} from "three";

/** Cea mai puternică lumină din reflexii.jpg, după ce o readucem la valoarea reală. */
const MAX_LIGHT = 16;

/**
 * Lumina și reflexiile logo-ului: câmpul de cale văzut din centrul lui, randat în Blender.
 * Un JPG nu poate păstra lumini foarte puternice, așa că au fost comprimate cu radical de
 * ordinul 3. Aici ridicăm la puterea a treia, ca să revină la valorile reale.
 */
export function createReflections(renderer: WebGLRenderer, image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Nu pot citi imaginea cu reflexii.");
  context.drawImage(image, 0, 0);

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const light = new Float32Array(data.length);
  for (let i = 0; i < data.length; i++) {
    const isAlpha = i % 4 === 3;
    light[i] = isAlpha ? 1 : MAX_LIGHT * (data[i] / 255) ** 3;
  }

  const panorama = new DataTexture(light, canvas.width, canvas.height, RGBAFormat, FloatType);
  panorama.flipY = true;
  panorama.mapping = EquirectangularReflectionMapping;
  panorama.needsUpdate = true;

  const generator = new PMREMGenerator(renderer);
  const target = generator.fromEquirectangular(panorama);
  generator.dispose();
  panorama.dispose();
  return target;
}
