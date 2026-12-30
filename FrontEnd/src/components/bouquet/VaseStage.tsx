import Image from "next/image";
import { useEffect, useRef } from "react";
import type { BuilderView, VaseBuilder } from "@/components/vase/engine/createBuilder";
import type { Bouquet } from "@/components/vase/engine/motion";
import { useCanvasScene } from "@/components/vase/useCanvasScene";
import { countKind, formatFlowers, formatStems } from "@/lib/bouquet/rules";
import type { BouquetItem } from "@/lib/types/bouquet";

interface VaseStageProps extends BuilderView {
  items: BouquetItem[];
  /** Așezarea florilor, comună cu ecranul de confirmare. O schimbă doar motorul. */
  bouquet: Bouquet;
  onRemove?: (slug: string) => void;
}

/**
 * Panoul cu vaza. React trimite motorului compoziția la fiecare schimbare; pozițiile și mișcarea
 * rămân în motor. Pe telefon panoul este lat și scund, pe calculator are forma vazei.
 */
export function VaseStage({ bouquet, onRemove, ...view }: VaseStageProps) {
  const { items, counts, wrap, isWrapped } = view;
  const builder = useRef<VaseBuilder>(null);
  // Ultima stare, pentru motorul care pornește abia după ce s-au încărcat pozele.
  const latest = useRef({ view, onRemove });

  const canvasRef = useCanvasScene(async (canvas, isStatic) => {
    const [{ builderImages, createBuilder }, { loadImages }] = await Promise.all([
      import("@/components/vase/engine/createBuilder"),
      import("@/components/vase/loadImages"),
    ]);
    const images = await loadImages(builderImages(latest.current.view));
    return () => {
      const current = createBuilder({
        canvas,
        bouquet,
        images,
        isStatic,
        view: latest.current.view,
        onRemove: (slug) => latest.current.onRemove?.(slug),
      });
      builder.current = current;
      return () => {
        current.stop();
        builder.current = null;
      };
    };
  });

  useEffect(() => {
    latest.current = { view: { items, counts, wrap, isWrapped }, onRemove };
  });
  useEffect(() => {
    builder.current?.update({ items, counts, wrap, isWrapped });
  }, [items, counts, wrap, isWrapped]);

  const flowers = formatFlowers(countKind(counts, items, "floare"));
  const greenery = formatStems(countKind(counts, items, "verdeata"));

  return (
    <div className="bg-photo h-stage md:rounded-stage landscape:rounded-stage md:w-stage-wide landscape:w-stage-wide relative mx-auto overflow-hidden md:aspect-3/4 md:h-auto landscape:aspect-3/4 landscape:h-auto">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Buchetul tău, ${isWrapped ? "ambalat" : "în vază"}: ${flowers} și ${greenery} de verdeață`}
        className="block size-full touch-pan-y"
      />
      <Image
        src="/img/bliss-logo-mov.svg"
        alt=""
        width={345}
        height={330}
        className="pointer-events-none absolute top-3 left-4 h-auto w-12 opacity-60 md:top-4 md:w-16"
      />
    </div>
  );
}
