"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Citește o durată din globals.css, în secunde, cum o vrea GSAP. */
function readDuration(token: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  return value.endsWith("ms") ? parseFloat(value) / 1000 : parseFloat(value);
}

/**
 * Dezvăluie pozele din interior de jos în sus, o singură dată, când intră în ecran.
 * În HTML pozele sunt vizibile; le ascunde abia JavaScript, și doar pe cele de sub ecran.
 */
export function PhotoReveal({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const photos = gsap.utils
          .toArray<HTMLElement>("img", container.current)
          .filter((photo) => photo.getBoundingClientRect().top > window.innerHeight);
        if (photos.length === 0) return;

        gsap.set(photos, { clipPath: "inset(100% 0% 0% 0%)" });
        ScrollTrigger.batch(photos, {
          start: "top bottom",
          once: true,
          onEnter: (entered) =>
            gsap.to(entered, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: readDuration("--transition-duration-reveal"),
              ease: "power3.out",
              stagger: 0.1,
              clearProps: "clipPath",
            }),
        });
      });
    },
    { scope: container },
  );

  return <div ref={container}>{children}</div>;
}
