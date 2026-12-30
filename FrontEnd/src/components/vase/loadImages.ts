/**
 * Încarcă pozele pentru un canvas, după adresă. Fără next/image, care face doar elemente <img>;
 * fișierele sunt deja la mărimea la care se desenează.
 * O poză lipsă nu oprește desenul: apare restul.
 */
export async function loadImages(sources: string[]): Promise<Map<string, HTMLImageElement>> {
  const images = new Map<string, HTMLImageElement>();
  await Promise.all(
    [...new Set(sources)].map(async (src) => {
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
        images.set(src, image);
      } catch {
        console.warn(`Poza ${src} nu s-a încărcat.`);
      }
    }),
  );
  return images;
}
