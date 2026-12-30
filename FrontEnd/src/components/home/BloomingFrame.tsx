"use client";

import { useRef, type ReactNode } from "react";
import { loadImages } from "@/components/vase/loadImages";
import { useCanvasScene } from "@/components/vase/useCanvasScene";

/** Poza primită, cu cale și frunze care cresc în jurul ei o singură dată. */
export function BloomingFrame({ children }: { children: ReactNode }) {
  // Next ascunde pagina la navigare, nu o șterge: la întoarcere, calele sunt deja crescute.
  const hasGrown = useRef(false);

  const canvasRef = useCanvasScene(async (canvas, isStatic) => {
    const { createBlooming, BLOOMING_IMAGES } = await import("./bloomingScene");
    const images = await loadImages(BLOOMING_IMAGES);
    return () =>
      createBlooming({
        canvas,
        images,
        isGrown: isStatic || hasGrown.current,
        onGrown: () => {
          hasGrown.current = true;
        },
      });
  });

  return (
    <div className="relative mx-auto w-full max-w-160 px-[13%]">
      <div className="rounded-t-stage relative aspect-4/5 overflow-hidden">{children}</div>
      {/* Mai lat decât rama și doar în partea ei de jos, ca fața din poză să rămână liberă. */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-[17%] h-4/5 w-[134%]"
      />
    </div>
  );
}
