import Image from "next/image";
import { homeContent } from "@/content/home";
import { ClientText } from "./ClientText";
import { HomeSection } from "./HomeSection";
import { PhotoReveal } from "./PhotoReveal";

export function AboutSection() {
  const { intro, story, photo, photoNote } = homeContent.about;

  return (
    <HomeSection id="despre-noi" title="Despre noi" className="bg-tint">
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <figure className="grid content-start gap-2">
          <PhotoReveal>
            <Image
              {...photo}
              alt={photo.alt}
              sizes="(min-width: 80rem) 38rem, (min-width: 48rem) 45vw, 90vw"
              className="h-auto w-full rounded-lg"
            />
          </PhotoReveal>
          {photoNote && (
            <figcaption className="text-content-muted text-sm">
              <ClientText content={photoNote} />
            </figcaption>
          )}
        </figure>
        <div className="grid max-w-prose content-start gap-4">
          <p>{intro}</p>
          <p>
            <ClientText content={story} />
          </p>
        </div>
      </div>
    </HomeSection>
  );
}
