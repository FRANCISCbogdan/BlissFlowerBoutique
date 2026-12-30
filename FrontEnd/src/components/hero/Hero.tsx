import { OrderLink } from "@/components/home/OrderLink";
import { HeroCanvas } from "./HeroCanvas";

/**
 * Logo-ul metalic într-un câmp de cale. Titlul este în HTML, pentru Google și cititoarele de
 * ecran; pe ecran, numele se citește pe logo. Se folosește în PushBack, care îi dă înălțimea.
 */
export function Hero() {
  return (
    // Culoare de brand, direct: hero-ul este decor și arată la fel în orice ton.
    <section className="bg-mov relative h-full overflow-hidden">
      <HeroCanvas />
      <h1 className="sr-only">Bliss Flower Boutique, florăria mov, acum și online</h1>
      <div className="inset-x-gutter bottom-hero-button absolute z-10 flex justify-center">
        <OrderLink
          tone="hero"
          shape="large"
          className="shadow-on-flowers focus-visible:outline-hero-focus max-sm:w-full"
        />
      </div>
    </section>
  );
}
