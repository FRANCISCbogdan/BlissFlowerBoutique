import { HeroBouquet } from "./HeroBouquet";
import { HeroScroll } from "./HeroScroll";

/**
 * Numele florăriei este titlul paginii, împărțit în două: „Bliss” uriaș, în spatele
 * buchetului, și „Flower Boutique” jos. Ordinea din HTML dă și ordinea straturilor.
 */
export function Hero() {
  return (
    <HeroScroll>
      <h1>
        <span
          data-hero-word
          className="text-wordmark text-mov landscape:inset-x-gutter absolute inset-x-0 top-[9svh] text-center font-extrabold landscape:top-[2svh] landscape:text-left"
        >
          Bliss
        </span>{" "}
        <span className="text-display bottom-section left-gutter absolute z-10 -translate-y-10">
          Flower Boutique
        </span>
      </h1>
      <div className="w-bouquet landscape:w-bouquet-wide landscape:right-gutter top-bouquet-top absolute inset-x-0 mx-auto -rotate-3 landscape:top-[40svh] landscape:left-auto">
        <HeroBouquet />
      </div>
      <p className="bottom-section left-gutter absolute z-10">Florăria mov, acum și online</p>
    </HeroScroll>
  );
}
