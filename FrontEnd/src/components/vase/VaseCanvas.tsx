"use client";

import type { ShowcaseFlowers } from "./engine/createShowcase";
import type { Look } from "./engine/look";
import { loadImages } from "./loadImages";
import { useCanvasScene } from "./useCanvasScene";

interface VaseCanvasProps {
  vase: ShowcaseFlowers;
  /** Ce se vede, pentru cititoarele de ecran. */
  label: string;
  onTouchSwap: (leaving: Look, arriving: Look) => void;
}

/** Vaza transparentă în care florile se schimbă singure. Umple elementul în care stă. */
export function VaseCanvas({ vase, label, onTouchSwap }: VaseCanvasProps) {
  const canvasRef = useCanvasScene(async (canvas, isStatic) => {
    const [{ createShowcase }, { GLASS }] = await Promise.all([
      import("./engine/createShowcase"),
      import("./engine/settings"),
    ]);
    const looks = [...vase.flowers, ...vase.greenery, ...vase.arrivals];
    const images = await loadImages([GLASS.back, GLASS.front, ...looks.map((look) => look.src)]);
    return () => createShowcase({ canvas, images, isStatic, onTouchSwap, ...vase });
  });

  // touch-pan-y: degetul pus pe vază derulează pagina în continuare.
  return (
    <canvas ref={canvasRef} role="img" aria-label={label} className="block size-full touch-pan-y" />
  );
}
