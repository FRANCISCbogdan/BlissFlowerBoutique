import type { UseFormRegisterReturn } from "react-hook-form";
import { StemImage } from "@/components/bouquet/StemImage";
import { FieldError } from "./Field";
import type { PhotoOption } from "./photos";

interface PhotoChoiceProps {
  photos: PhotoOption[];
  error: string | undefined;
  registration: UseFormRegisterReturn;
}

/** Butoane radio adevărate, ascunse sub poze. */
export function PhotoChoice({ photos, error, registration }: PhotoChoiceProps) {
  return (
    <fieldset aria-describedby="poza-eroare" className="grid min-w-0 gap-1">
      <legend className="font-semibold">Poză</legend>
      <div className="flex flex-wrap gap-2">
        {photos.map(({ src, label }) => (
          <label
            key={src}
            className="bg-photo has-checked:border-accent has-focus-visible:outline-accent relative grid size-16 cursor-pointer place-items-center rounded-full border-4 border-transparent has-focus-visible:outline-3"
          >
            <input type="radio" value={src} className="sr-only" {...registration} />
            <span className="sr-only">{label}</span>
            <StemImage src={src} className="size-12" />
          </label>
        ))}
      </div>
      <FieldError id="poza" error={error} />
    </fieldset>
  );
}
