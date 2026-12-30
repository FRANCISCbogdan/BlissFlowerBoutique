import Image from "next/image";
import { ClientText } from "@/components/ui/ClientText";
import { homeContent } from "@/content/home";
import { BloomingFrame } from "./BloomingFrame";

/** Bandă mov. Poza stă lipită de marginea de jos, ca florile să crească din ea. */
export function AboutSection() {
  const { intro, story, photo } = homeContent.about;

  return (
    <section
      id="despre-noi"
      data-on-dark
      aria-labelledby="despre-noi-titlu"
      className="bg-band text-on-band px-gutter pt-section overflow-hidden md:scroll-mt-20"
    >
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.05fr_1fr] md:gap-18">
        <BloomingFrame>
          {"src" in photo ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 48rem) 30rem, 70vw"
              className="object-cover"
            />
          ) : (
            <p className="bg-on-band/20 h-full px-6 pt-8 text-center">
              <ClientText content={photo} />
            </p>
          )}
        </BloomingFrame>
        <div className="grid max-w-prose content-center justify-items-start gap-4 pb-14">
          <h2 id="despre-noi-titlu">Despre noi</h2>
          <p>{intro}</p>
          <p>
            <ClientText content={story} />
          </p>
        </div>
      </div>
    </section>
  );
}
