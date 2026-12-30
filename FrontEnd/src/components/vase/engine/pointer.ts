import { fitView } from "./geometry";
import type { Stem } from "./motion";

/** Jumătate din 44px, cât trebuie să aibă orice lucru care se atinge cu degetul. */
const MIN_TOUCH_RADIUS = 22;

interface TouchOptions {
  /** Firul de la un punct din spațiul de desen. */
  find: (point: { x: number; y: number }, minRadius: number) => Stem | undefined;
  onTouch: (stem: Stem) => void;
}

/** Atingerea și mouse-ul pe canvas, traduse în fire din vază. Întoarce oprirea. */
export function listenToTouch(canvas: HTMLCanvasElement, options: TouchOptions): () => void {
  const { find, onTouch } = options;
  let hovered: Stem | undefined;

  const stemAt = (event: MouseEvent) => {
    const box = canvas.getBoundingClientRect();
    const { scale, x, y } = fitView(box.width, box.height);
    return find(
      { x: (event.clientX - box.left) / scale - x, y: (event.clientY - box.top) / scale - y },
      MIN_TOUCH_RADIUS / scale,
    );
  };

  const onClick = (event: MouseEvent) => {
    const stem = stemAt(event);
    if (stem) onTouch(stem);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const stem = stemAt(event);
    canvas.style.cursor = stem ? "pointer" : "";
    // Firul se clatină ușor sub mouse, ca semn că se poate atinge.
    if (stem && stem !== hovered && stem.phase === "still") stem.tiltSpeed += 0.35;
    hovered = stem;
  };

  canvas.addEventListener("click", onClick);
  canvas.addEventListener("pointermove", onPointerMove);
  return () => {
    canvas.removeEventListener("click", onClick);
    canvas.removeEventListener("pointermove", onPointerMove);
  };
}
