"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Bara cu butonul de comandă, lipită pe telefon deasupra barei cu meniul. Apare doar când nu
 * se vede niciun element cu data-hides-sticky-order (hero-ul, alte butoane mari, footerul).
 * Ascunsă, este inert: nu poate fi atinsă și Tab trece peste ea.
 */
export function StickyOrder({ children }: { children: ReactNode }) {
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      }
      setIsShown(visible.size === 0);
    });
    document
      .querySelectorAll("[data-hides-sticky-order]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!isShown}
      className={`bg-surface border-line px-gutter bottom-tab-bar duration-base ease-out-soft fixed inset-x-0 z-10 border-t transition md:hidden ${isShown ? "" : "invisible translate-y-full"}`}
    >
      <div className="grid py-2">{children}</div>
    </div>
  );
}
