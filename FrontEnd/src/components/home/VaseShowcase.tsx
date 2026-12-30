"use client";

import { useState, type ReactNode } from "react";
import type { ShowcaseFlowers } from "@/components/vase/engine/createShowcase";
import { VaseCanvas } from "@/components/vase/VaseCanvas";

interface VaseShowcaseProps {
  vase: ShowcaseFlowers;
  heading: ReactNode;
  children: ReactNode;
}

/** Vaza și textul de lângă ea, care spune ce floare a ieșit și ce floare intră. */
export function VaseShowcase({ vase, heading, children }: VaseShowcaseProps) {
  const [message, setMessage] = useState("Atinge o floare ca să o schimbi.");

  return (
    <>
      <div className="bg-tint rounded-stage w-vase mx-auto aspect-3/4 overflow-hidden">
        <VaseCanvas
          vase={vase}
          label="Vază transparentă cu flori care se schimbă"
          onTouchSwap={(leaving, arriving) =>
            setMessage(`Ai scos: ${leaving.name}. Intră: ${arriving.name}.`)
          }
        />
      </div>
      <div className="grid justify-items-start gap-4">
        {heading}
        {/* Loc pentru două rânduri: butonul nu se mută când se schimbă textul. */}
        <p role="status" className="min-h-[2lh] max-w-prose">
          {message}
        </p>
        {children}
      </div>
    </>
  );
}
