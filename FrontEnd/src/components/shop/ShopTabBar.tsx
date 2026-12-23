import { ShopNav } from "./ShopNav";

/**
 * Bara de jos de pe telefon. Este sticky, nu fixed: ocupă loc în pagină,
 * deci la capătul derulării nu acoperă nimic.
 */
export function ShopTabBar() {
  return (
    <nav
      aria-label="Meniu principal"
      className="h-tab-bar pb-safe-bottom bg-surface border-line sticky bottom-0 z-20 border-t md:hidden"
    >
      <ShopNav
        listClassName="grid h-full grid-cols-4"
        linkClassName="aria-[current=page]:border-accent aria-[current=page]:text-accent aria-[current=page]:font-semibold active:bg-hover border-t-2 border-transparent duration-fast flex h-full flex-col items-center justify-center gap-1 text-xs transition"
      />
    </nav>
  );
}
