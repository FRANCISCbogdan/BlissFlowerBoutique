import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoReveal } from "./PhotoReveal";

/** Bandă pe toată lățimea. Marginea negativă scoate buchetul puțin deasupra ei. */
export function CustomBouquetBand() {
  return (
    <section
      id="buchetul-tau"
      aria-labelledby="buchetul-tau-titlu"
      className="bg-band text-on-band px-gutter mt-12 pb-12 md:scroll-mt-20 md:pb-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="-mt-16 justify-self-center md:order-last md:-mt-24">
          <PhotoReveal>
            <Image
              src="/img/crini2.webp"
              alt="Buchet cu crini roz, trandafiri și crizanteme verzi"
              width={1247}
              height={1359}
              sizes="(min-width: 48rem) 26rem, 16rem"
              className="h-auto w-64 md:w-104"
            />
          </PhotoReveal>
        </div>
        <div className="grid justify-items-start gap-6">
          <h2 id="buchetul-tau-titlu">Buchetul tău</h2>
          <p className="max-w-prose">
            Alegi florile, verdeața și ambalajul și vezi buchetul crescând.
          </p>
          {/* Cât se vede butonul acesta, cel lipit jos se ascunde. */}
          <div data-hides-sticky-order className="max-md:w-full">
            <ButtonLink
              href="/buchetul-tau"
              tone="soft"
              className="focus-visible:outline-highlight max-md:w-full"
            >
              Fă-ți buchetul
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
