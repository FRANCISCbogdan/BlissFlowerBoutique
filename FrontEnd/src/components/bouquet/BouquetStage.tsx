import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import type { Ref } from "react";
import type { Arrangement } from "@/lib/bouquet/arrange";
import { formatStems } from "@/lib/bouquet/rules";
import type { Wrap } from "@/lib/types/bouquet";
import { StageStem } from "./StageStem";
import { directly, softSpring } from "./motion";
import type { StemOrigin } from "./useBouquet";

interface BouquetStageProps {
  ref: Ref<HTMLDivElement>;
  arrangement: Arrangement;
  wrap: Wrap | undefined;
  origins: Readonly<Record<string, StemOrigin>>;
}

/**
 * Straturile, de la spate la față: ambalaj, verdeață, flori, ambalaj cu panglică.
 * Pe fundal nu se apasă nimic, iar firele pot zbura peste rândul de jos.
 */
export function BouquetStage({ ref, arrangement, wrap, origins }: BouquetStageProps) {
  const isReduced = useReducedMotion() ?? false;
  const { stems, growth } = arrangement;

  return (
    <div className="bg-photo pointer-events-none md:rounded-lg landscape:rounded-lg">
      <div
        ref={ref}
        role="img"
        aria-label={`Buchetul tău, ${formatStems(stems.length)}`}
        className="w-stage md:max-w-stage-wide landscape:max-w-stage-wide relative isolate mx-auto aspect-square md:w-full landscape:w-full"
      >
        {wrap && <WrapLayer src={wrap.backImage} growth={growth} isReduced={isReduced} />}
        <AnimatePresence initial={false}>
          {stems.map((stem) => (
            <StageStem
              key={stem.id}
              stem={stem}
              origin={origins[stem.slug]}
              isReduced={isReduced}
            />
          ))}
        </AnimatePresence>
        {wrap && <WrapLayer src={wrap.frontImage} growth={growth} isReduced={isReduced} isFront />}
      </div>
    </div>
  );
}

interface WrapLayerProps {
  src: string;
  growth: number;
  isReduced: boolean;
  isFront?: boolean;
}

function WrapLayer({ src, growth, isReduced, isFront = false }: WrapLayerProps) {
  return (
    <m.div
      className={`absolute inset-0 ${isFront ? "z-100" : "z-0"}`}
      initial={false}
      animate={{ scale: growth }}
      transition={isReduced ? directly : softSpring}
    >
      <Image src={src} alt="" fill loading="eager" />
    </m.div>
  );
}
