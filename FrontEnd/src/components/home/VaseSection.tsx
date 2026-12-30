import { ButtonLink } from "@/components/ui/Button";
import { pickLooks } from "@/components/vase/engine/look";
import { homeVase } from "@/content/homeVase";
import { getBouquetItems } from "@/lib/api";
import { VaseShowcase } from "./VaseShowcase";

/** Vaza cu flori care se schimbă și trimiterea spre „Buchetul tău”. */
export async function VaseSection() {
  const items = await getBouquetItems();
  const vase = {
    flowers: pickLooks(items, homeVase.flowers),
    greenery: pickLooks(items, homeVase.greenery),
    arrivals: pickLooks(items, homeVase.arrivals),
  };

  return (
    <section
      id="buchetul-tau"
      aria-labelledby="buchetul-tau-titlu"
      className="px-gutter py-section md:scroll-mt-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-[1.1fr_1fr] md:gap-12">
        <VaseShowcase
          vase={vase}
          heading={<h2 id="buchetul-tau-titlu">Fă-ți buchetul, floare cu floare</h2>}
        >
          {/* Cât se vede butonul acesta, cel lipit jos se ascunde. */}
          <div data-hides-sticky-order>
            <ButtonLink href="/buchetul-tau">Începe buchetul</ButtonLink>
          </div>
        </VaseShowcase>
      </div>
    </section>
  );
}
