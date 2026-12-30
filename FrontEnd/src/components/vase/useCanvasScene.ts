import { useEffect, useEffectEvent, useRef } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";

/** Cu un ecran și jumătate înainte: destul cât pozele să fie gata când ajungi la desen. */
const NEAR = "150% 0px";

/**
 * Încarcă ce îi trebuie desenului (cod și poze) și întoarce funcția care îl pornește.
 * Aceea, la rândul ei, întoarce funcția care îl oprește.
 */
type LoadScene = (canvas: HTMLCanvasElement, isStatic: boolean) => Promise<() => () => void>;

/**
 * Leagă un desen 2D de un <canvas>. Codul și pozele se descarcă abia când te apropii, iar la
 * plecarea de pe pagină totul se oprește, chiar dacă încărcarea nu s-a terminat.
 */
export function useCanvasScene(load: LoadScene) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isStatic = useMediaQuery("(prefers-reduced-motion: reduce)");
  const loadScene = useEffectEvent(load);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isStatic === null) return;

    let isCancelled = false;
    let stop: (() => void) | undefined;

    const start = async () => {
      const startScene = await loadScene(canvas, isStatic);
      if (!isCancelled) stop = startScene();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        start().catch((error: unknown) => console.warn("Desenul nu a pornit.", error));
      },
      { rootMargin: NEAR },
    );
    observer.observe(canvas);

    return () => {
      isCancelled = true;
      observer.disconnect();
      stop?.();
    };
  }, [isStatic]);

  return canvasRef;
}
