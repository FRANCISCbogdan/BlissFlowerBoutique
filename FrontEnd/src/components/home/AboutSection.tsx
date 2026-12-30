import Image from "next/image";
import { homeContent } from "@/content/home";
import { ClientText } from "./ClientText";
import { PhotoReveal } from "./PhotoReveal";

/**
 * Pe calculator, poza umple jumătatea stângă până la marginea ecranului, deci secțiunea nu
 * folosește HomeSection, care pune margini. Pe telefon, poza vine prima, întreagă.
 */
export function AboutSection() {
  const { intro, story, photo, photoNote } = homeContent.about;

  return (
    <section
      id="despre-noi"
      aria-labelledby="despre-noi-titlu"
      className="bg-tint grid md:scroll-mt-20 md:grid-cols-2"
    >
      <div className="md:min-h-half-photo relative">
        <PhotoReveal>
          <Image
            {...photo}
            alt={photo.alt}
            sizes="(min-width: 48rem) 50vw, 100vw"
            className="h-auto w-full md:absolute md:inset-0 md:h-full md:object-cover"
          />
        </PhotoReveal>
      </div>
      <div className="px-gutter py-section grid max-w-prose gap-4 self-center">
        <h2 id="despre-noi-titlu">Despre noi</h2>
        <p>{intro}</p>
        <p>
          <ClientText content={story} />
        </p>
        {photoNote && (
          <p className="text-content-muted text-sm">
            <ClientText content={photoNote} />
          </p>
        )}
      </div>
    </section>
  );
}
