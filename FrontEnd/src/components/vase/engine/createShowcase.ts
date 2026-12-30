import { startCanvasLoop } from "../canvasLoop";
import { drawVase } from "./draw";
import { findFlower, fitView } from "./geometry";
import type { Look } from "./look";
import { createStem, sendOut, stepBouquet, type Bouquet, type Stem } from "./motion";
import { listenToTouch } from "./pointer";
import { DURATION } from "./settings";
import { createShadows, type Shadows } from "./shadows";
import { nextArrival, stemForTurn } from "./showcase";

export interface ShowcaseFlowers {
  /** Florile și verdeața de la început, în ordinea locurilor. */
  flowers: Look[];
  greenery: Look[];
  /** Florile care intră pe rând în locul celor care pleacă. */
  arrivals: Look[];
}

interface ShowcaseOptions extends ShowcaseFlowers {
  canvas: HTMLCanvasElement;
  images: ReadonlyMap<string, HTMLImageElement>;
  isStatic: boolean;
  /** Doar când omul atinge o floare, nu și la schimbările automate. */
  onTouchSwap: (leaving: Look, arriving: Look) => void;
}

/** Vaza de pe prima pagină: florile se schimbă singure sau la atingere. Întoarce oprirea. */
export function createShowcase(options: ShowcaseOptions): () => void {
  const { canvas, images, flowers, greenery, arrivals, isStatic, onTouchSwap } = options;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D nu este disponibil.");

  const bouquet: Bouquet = {
    flowers: flowers.map(createStem),
    greenery: greenery.map(createStem),
    wrap: 0,
  };
  let shadows: Shadows = new Map();
  let untilNext = DURATION.firstSwap;
  let turn = 0;
  let position = 0;

  const draw = () => drawVase(context, bouquet, images, shadows);

  function swap(stem: Stem): Look | null {
    if (stem.phase !== "still") return null;
    let next = stem.look; // verdeața se întoarce aceeași
    if (stem.look.kind === "floare")
      ({ look: next, position } = nextArrival(arrivals, position, stem.look, bouquet.flowers));
    if (isStatic) {
      stem.look = next; // fără zbor: floarea nouă este deja la locul ei
      draw();
    } else sendOut(bouquet, stem, next);
    return next;
  }

  const stopLoop = startCanvasLoop({
    canvas,
    isStatic,
    draw,
    onResize() {
      const looks = [...flowers, ...arrivals];
      shadows = createShadows(looks, images, fitView(canvas.width, canvas.height).scale);
    },
    step(dt, time) {
      untilNext -= dt;
      if (untilNext < 0) {
        const stem = stemForTurn(bouquet, turn++);
        if (stem) swap(stem);
        untilNext = DURATION.nextSwap;
      }
      // Doi pași mici în loc de unul mare: arcurile rămân stabile.
      stepBouquet(bouquet, dt / 2, time);
      stepBouquet(bouquet, dt / 2, time);
      return true;
    },
  });

  const stopTouch = listenToTouch(canvas, {
    find: (point, minRadius) => findFlower(bouquet.flowers, point, minRadius),
    onTouch(stem) {
      const leaving = stem.look;
      const arriving = swap(stem);
      untilNext = DURATION.afterTouch;
      if (arriving) onTouchSwap(leaving, arriving);
    },
  });

  return () => {
    stopLoop();
    stopTouch();
  };
}
