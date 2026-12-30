import { OrderLink } from "@/components/home/OrderLink";
import { HeroBouquet } from "./HeroBouquet";
import { HeroScroll } from "./HeroScroll";

/**
 * Numele florăriei este împărțit în două: „Bliss” uriaș, în spatele buchetului, și
 * „Flower Boutique” jos. „Bliss” cel uriaș este decor; titlul citit de Google și de
 * cititoarele de ecran este h1-ul de jos, cu numele întreg.
 */
export function BouquetHero() {
  return (
    <HeroScroll>
      <p
        data-hero-word
        aria-hidden="true"
        className="font-display text-wordmark text-mov landscape:inset-x-gutter absolute inset-x-0 top-[9svh] text-center font-extrabold landscape:top-[2svh] landscape:text-left"
      >
        Bliss
      </p>
      <div className="w-bouquet landscape:w-bouquet-wide landscape:right-gutter top-bouquet-top absolute inset-x-0 mx-auto -rotate-3 landscape:top-[40svh] landscape:left-auto">
        <HeroBouquet />
      </div>
      <div className="bottom-hero-bottom inset-x-gutter pointer-events-none absolute z-10">
        <h1>
          <span className="sr-only">Bliss </span>Flower Boutique
        </h1>
        <p className="mt-2 mb-4">Florăria mov, acum și online</p>
        <OrderLink className="pointer-events-auto max-md:portrait:w-full" />
      </div>
    </HeroScroll>
  );
}
