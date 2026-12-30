"use client";

import { useRef, useState, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CoverContext } from "./coverContext";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Cum arată hero-ul când pagina l-a acoperit: 84% din mărime, urcat cu 3%, întunecat 62%. */
const SHRINK = 0.16;
const LIFT = 3;
const SHADE = 0.62;
/** De la acest progres, pagina a ajuns peste butonul de jos: Tab nu mai are ce căuta acolo. */
const BUTTON_COVERED = 0.1;

interface PushBackProps {
  hero: ReactNode;
  children: ReactNode;
}

/**
 * Hero-ul stă lipit de ecran (sticky), iar pagina urcă peste el și îl împinge în spate.
 * ScrollTrigger doar măsoară cât a urcat pagina, de la 0 la 1; nu fixează și nu animă nimic
 * singur, deci hero-ul urmează degetul exact, în ambele sensuri.
 */
export function PushBack({ hero, children }: PushBackProps) {
  const card = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const [isButtonCovered, setIsButtonCovered] = useState(false);
  const [isCovered, setIsCovered] = useState(false);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        full: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        const cardStyle = card.current?.style;
        const shadeStyle = shade.current?.style;
        if (!cardStyle || !shadeStyle) return;

        const apply = (progress: number) => {
          if (conditions?.full) {
            const eased = progress * (2 - progress); // pornește repede, se oprește lin
            cardStyle.transform = progress
              ? `scale(${1 - SHRINK * eased}) translateY(${-LIFT * eased}%)`
              : "";
            // Colțurile ajung la raza întreagă în prima treime.
            cardStyle.setProperty("--corner", String(Math.min(1, progress * 3)));
          }
          shadeStyle.opacity = String(progress * SHADE);
          setIsButtonCovered(progress > BUTTON_COVERED);
          setIsCovered(progress >= 1);
        };

        const trigger = ScrollTrigger.create({
          trigger: page.current,
          start: "top bottom",
          end: "top top",
          scrub: true,
          onUpdate: ({ progress }) => apply(progress),
          onRefresh: ({ progress }) => apply(progress),
        });
        apply(trigger.progress);

        return () => {
          cardStyle.transform = "";
          cardStyle.removeProperty("--corner");
          shadeStyle.opacity = "0";
        };
      },
    );
  });

  return (
    <CoverContext value={isCovered}>
      {/* Culorile din spatele hero-ului țin de decor și nu se schimbă cu tonul paginii. */}
      <div className="bg-hero-backdrop h-hero-track motion-reduce:h-hero-track-reduced relative">
        {/* Iese din ecran exact când pagina a acoperit hero-ul; abia atunci apare StickyOrder. */}
        <div
          data-hides-sticky-order
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-[100svh]"
        />
        <div inert={isButtonCovered} className="sticky top-0 h-svh overflow-clip">
          <div
            ref={card}
            className="relative h-full origin-[50%_42%] overflow-hidden rounded-[calc(var(--radius-hero)*var(--corner,0))] will-change-transform"
          >
            {hero}
            <div
              ref={shade}
              aria-hidden="true"
              className="bg-hero-shade pointer-events-none absolute inset-0 z-20 opacity-0"
            />
          </div>
        </div>
      </div>
      <div ref={page} className="bg-page rounded-t-panel shadow-panel relative z-10 -mt-[100svh]">
        {children}
      </div>
    </CoverContext>
  );
}
