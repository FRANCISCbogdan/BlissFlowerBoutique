import type { StemCounts, Wrap } from "@/lib/types/bouquet";
import { startCanvasLoop } from "../canvasLoop";
import { loadImages } from "../loadImages";
import { drawVase, type Paper } from "./draw";
import { findFlower, findGreenery, fitView } from "./geometry";
import { resolveLooks, type VaseItem } from "./look";
import { isDeparting, stepBouquet, stepWrap, type Bouquet } from "./motion";
import { listenToTouch } from "./pointer";
import { GLASS } from "./settings";
import { createShadows, type Shadows } from "./shadows";
import { removeStems, syncBouquet } from "./sync";

/** Ce trebuie să se vadă. Vine din React, la fiecare schimbare. */
export interface BuilderView {
  items: VaseItem[];
  counts: StemCounts;
  wrap: Wrap | undefined;
  isWrapped: boolean;
}

interface BuilderOptions {
  canvas: HTMLCanvasElement;
  /** Așezarea firelor. O ține cine folosește vaza, ca să rămână la fel și pe alt ecran. */
  bouquet: Bouquet;
  images: Map<string, HTMLImageElement>;
  isStatic: boolean;
  view: BuilderView;
  /** Omul a atins un fir; motorul l-a scos deja din vază. */
  onRemove: (slug: string) => void;
}

export interface VaseBuilder {
  update: (view: BuilderView) => void;
  stop: () => void;
}

const paperOf = (wrap: Wrap | undefined): Paper | undefined =>
  wrap && { back: wrap.backImage, front: wrap.frontImage };

/** Pozele de care are nevoie vaza pentru ce se vede acum și pentru orice floare din listă. */
export function builderImages({ items, wrap }: BuilderView): string[] {
  const papers = wrap ? [wrap.backImage, wrap.frontImage] : [];
  const looks = items.flatMap(resolveLooks).map((look) => look.src);
  return [GLASS.back, GLASS.front, ...papers, ...looks];
}

/** Vaza din „Buchetul tău”: urmează compoziția primită și se ambalează. */
export function createBuilder(options: BuilderOptions): VaseBuilder {
  const { canvas, bouquet, images, isStatic, onRemove } = options;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D nu este disponibil.");

  let { view } = options;
  let paper = paperOf(view.wrap);
  let shadows: Shadows = new Map();
  let isStopped = false;

  const draw = () => drawVase(context, bouquet, images, shadows, paper);
  const prepareShadows = () => {
    const { scale } = fitView(canvas.width, canvas.height);
    shadows = createShadows(view.items.flatMap(resolveLooks), images, scale);
  };

  /** Alt ambalaj sau o floare nouă în catalog: pozele lor se descarcă abia acum. */
  async function loadMissing() {
    const missing = builderImages(view).filter((src) => !images.has(src));
    if (missing.length > 0) {
      for (const [src, image] of await loadImages(missing)) images.set(src, image);
      if (isStopped) return;
      prepareShadows();
    }
    paper = paperOf(view.wrap); // hârtia veche se vede până e gata cea nouă
    if (isStatic) draw();
  }

  function update(next: BuilderView) {
    view = next;
    syncBouquet(bouquet, view.items, view.counts, isStatic);
    if (isStatic) bouquet.wrap = view.isWrapped ? 1 : 0;
    void loadMissing();
  }

  const stopLoop = startCanvasLoop({
    canvas,
    isStatic,
    draw,
    onResize: prepareShadows,
    step(dt, time) {
      for (const half of [dt / 2, dt / 2]) {
        stepBouquet(bouquet, half, time);
        stepWrap(bouquet, view.isWrapped, half);
      }
      return true;
    },
  });

  const stopTouch = listenToTouch(canvas, {
    find(point, minRadius) {
      if (view.isWrapped || bouquet.wrap > 0.02) return undefined;
      const present = bouquet.flowers.filter((stem) => !isDeparting(stem));
      return (
        findFlower(present, point, minRadius) ??
        findGreenery(
          bouquet.greenery.filter((stem) => !isDeparting(stem)),
          point,
        )
      );
    },
    onTouch(stem) {
      // Pleacă exact firul atins. React scade numărul, iar la update nu mai e nimic de scos.
      removeStems(bouquet, [stem], isStatic);
      onRemove(stem.look.slug);
    },
  });

  update(view);
  return {
    update,
    stop() {
      isStopped = true;
      stopLoop();
      stopTouch();
    },
  };
}
