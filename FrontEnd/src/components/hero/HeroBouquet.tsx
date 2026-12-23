"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/** Cât din hero s-a derulat, de la 0 la 1. */
function scrollProgress(track: Element) {
  const { top, height } = track.getBoundingClientRect();
  const distance = height - window.innerHeight;
  return distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 0;
}

/**
 * Poza se vede imediat. Când scena 3D e gata, canvasul îi ia locul, în aceeași poziție.
 * Dacă WebGL lipsește sau omul preferă mai puțină mișcare, rămâne poza.
 */
export function HeroBouquet() {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const photo = image.current;
    const surface = canvas.current;
    const track = surface?.closest("[data-hero-track]");
    if (!photo || !surface || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    const start = async () => {
      const [{ createBouquetScene }] = await Promise.all([
        import("./bouquetScene"),
        photo.decode(),
      ]);
      if (cancelled) return;
      const stop = await createBouquetScene({
        canvas: surface,
        photoUrl: photo.currentSrc, // aceeași poză, deja descărcată
        depthUrl: "/img/adancime.jpg",
        getProgress: () => scrollProgress(track),
      });
      if (cancelled) return stop();
      dispose = stop;
      setReady(true);
    };

    start().catch((error: unknown) => {
      console.warn("Buchetul 3D nu a pornit, rămâne poza.", error);
    });

    return () => {
      cancelled = true;
      dispose?.();
      setReady(false);
    };
  }, []);

  return (
    <div data-hero-bouquet className="relative">
      <Image
        ref={image}
        src="/img/crini2.webp"
        alt="Buchet cu crini roz, trandafiri și crizanteme verzi"
        width={1247}
        height={1359}
        sizes="(orientation: landscape) 46vw, 88vw"
        loading="eager"
        fetchPriority="high"
        className={`h-auto w-full ${ready ? "opacity-0" : ""}`}
      />
      {/* Cu 4% mai mare pe fiecare latură, ca marginile să aibă loc să se miște. */}
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`absolute -inset-[4%] size-[108%] ${ready ? "" : "opacity-0"}`}
      />
    </div>
  );
}
