"use client";

import type { ReactNode } from "react";
import { useIsCovered } from "@/components/push-back/coverContext";

interface HomeNavProps {
  /** Antetul, pentru calculator. */
  header: ReactNode;
  /** Bara de jos, pentru telefon. */
  tabBar: ReactNode;
}

const barStyles = "bg-surface duration-base ease-out-soft fixed inset-x-0 z-20 transition";

/**
 * Meniul magazinului pe prima pagină. Apare abia după ce pagina a acoperit hero-ul.
 * Ascuns, este inert: Tab trece peste el. data-tone îi dă aceeași margine ca în magazin.
 */
export function HomeNav({ header, tabBar }: HomeNavProps) {
  const isShown = useIsCovered();

  return (
    <>
      <div
        data-tone="light"
        inert={!isShown}
        className={`${barStyles} border-line top-0 border-b max-md:hidden ${isShown ? "" : "invisible -translate-y-full"}`}
      >
        {header}
      </div>
      <div
        inert={!isShown}
        className={`${barStyles} bottom-0 md:hidden ${isShown ? "" : "invisible translate-y-full"}`}
      >
        {tabBar}
      </div>
    </>
  );
}
