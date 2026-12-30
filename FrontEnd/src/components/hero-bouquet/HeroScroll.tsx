"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Secțiunea este mai înaltă decât ecranul, iar scena din ea stă lipită (sticky).
 * Derularea prin diferența de înălțime mișcă numele și buchetul.
 */
export function HeroScroll({ children }: { children: ReactNode }) {
  const track = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: track.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          })
          .to("[data-hero-word]", { yPercent: -18, scale: 1.08 }, 0)
          .to(
            "[data-hero-bouquet]",
            { yPercent: -10, scale: 1.15, rotation: 4, transformOrigin: "20% 0%" },
            0,
          );
      });
    },
    { scope: track },
  );

  return (
    <section
      ref={track}
      data-hero-track
      data-hides-sticky-order
      className="motion-safe:h-bouquet-track"
    >
      {/* Culori de brand, direct: hero-ul este decor și arată la fel în orice ton. */}
      <div className="bg-liliac text-ink sticky top-0 h-svh overflow-hidden">{children}</div>
    </section>
  );
}
