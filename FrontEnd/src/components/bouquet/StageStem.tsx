import * as m from "motion/react-m";
import type { Ref } from "react";
import type { PlacedStem } from "@/lib/bouquet/arrange";
import { directly, leave, softSpring } from "./motion";
import { StemImage } from "./StemImage";
import type { StemOrigin } from "./useBouquet";

interface StageStemProps {
  /** Cerut de AnimatePresence. */
  ref?: Ref<HTMLDivElement>;
  stem: PlacedStem;
  origin: StemOrigin | undefined;
  isReduced: boolean;
}

/** Latura pozei la scale 1, în procente din scenă. Aceeași valoare ca w-11/25. */
const IMAGE_SIZE = 44;
/** Florile nu sunt cercuri perfecte: poza puțin mai mare acoperă hârtia dintre petale. */
const PETAL_OVERLAP = 1.1;

/**
 * Un fir din buchet. Elementul animat are mărimea scenei, deci x și y în procente
 * sunt chiar procente din scenă și nu depind de ecran. Se schimbă doar transform și opacity.
 */
export function StageStem({ ref, stem, origin, isReduced }: StageStemProps) {
  const place = {
    x: `${stem.x}%`,
    y: `${stem.y}%`,
    scale: (stem.radius * 2 * PETAL_OVERLAP) / IMAGE_SIZE,
    rotate: stem.rotate,
    opacity: 1,
  };
  const start = origin && {
    x: `${origin.x}%`,
    y: `${origin.y}%`,
    scale: origin.width / IMAGE_SIZE,
    rotate: 0,
    opacity: 1,
  };

  return (
    <m.div
      ref={ref}
      data-stem={stem.id}
      className="absolute inset-0 grid place-items-center"
      style={{ zIndex: stem.layer + 1 }}
      initial={isReduced || !start ? false : start}
      animate={place}
      exit={{
        opacity: 0,
        scale: place.scale * 0.6,
        transition: isReduced ? directly : leave,
      }}
      transition={isReduced ? directly : softSpring}
    >
      <StemImage src={stem.image} className="aspect-square w-11/25" isEager />
    </m.div>
  );
}
