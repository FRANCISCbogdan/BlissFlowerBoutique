"use client";

import { useEffect, useRef, useState } from "react";
import { useIsCovered } from "@/components/push-back/coverContext";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { HeroScene } from "./scene/createHeroScene";
import type { FieldKind } from "./scene/settings";

/** Ce câmp de flori se potrivește ecranului. null = încă nu știm (pe server). */
function useFieldKind(isMobile: boolean | null): FieldKind | null {
  const isNarrow = useMediaQuery("(max-width: 699px) and (max-aspect-ratio: 9/10)");
  const isUltrawide = useMediaQuery("(min-aspect-ratio: 19/10)");
  if (isMobile === null || isNarrow === null || isUltrawide === null) return null;
  if (isNarrow) return "narrow";
  // Telefonul culcat ia mereu câmpul lat, ca bara de adresă care apare și dispare să nu-l schimbe.
  return isUltrawide || isMobile ? "ultrawide" : "wide";
}

/**
 * Întâi se vede logo-ul SVG. Când scena 3D e gata, îi ia locul, la aceeași mărime.
 * Fără WebGL, sau dacă ceva nu se încarcă, rămâne SVG-ul.
 */
export function HeroCanvas() {
  const host = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<HeroScene | null>(null);
  const isCovered = useIsCovered();
  const isMobile = useMediaQuery("(max-width: 699px), (max-height: 499px)");
  const isStatic = useMediaQuery("(prefers-reduced-motion: reduce)");
  const field = useFieldKind(isMobile);

  useEffect(() => {
    const element = host.current;
    if (!element || field === null || isMobile === null || isStatic === null) return;

    let cancelled = false;
    let current: HeroScene | undefined;
    const stop = () => {
      current?.dispose();
      current = undefined;
      setScene(null);
    };

    const start = async () => {
      const { createHeroScene, loadHeroAssets } = await import("./scene/createHeroScene");
      if (cancelled) return;
      const assets = await loadHeroAssets(isMobile);
      if (cancelled) return;
      current = createHeroScene({
        host: element,
        assets,
        field,
        isMobile,
        isStatic,
        onLost: stop,
      });
      setScene(current);
    };

    start().catch((error: unknown) => {
      console.warn("Hero-ul 3D nu a pornit, rămâne logo-ul simplu.", error);
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, [field, isMobile, isStatic]);

  useEffect(() => {
    scene?.setPaused(isCovered);
  }, [scene, isCovered]);

  return (
    <>
      {/* Fără next/image: un SVG nu are ce optimiza, iar scena citește același fișier.
          alt este gol pentru că numele florăriei este deja în h1. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero/bliss-logo-alb.svg"
        alt=""
        width={345}
        height={330}
        fetchPriority="high"
        className={`top-hero-logo w-hero-logo landscape:top-hero-logo-wide landscape:w-hero-logo-wide duration-slow absolute left-1/2 h-auto max-w-none -translate-1/2 transition-opacity ${scene ? "opacity-0" : ""}`}
      />
      <div
        ref={host}
        aria-hidden="true"
        className={`duration-slow absolute inset-0 transition-opacity ${scene ? "" : "opacity-0"}`}
      />
    </>
  );
}
