import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** Trimitere discretă spre coroane, în tonul lor sobru. Fără poze și fără animații. */
export function WreathsRow() {
  return (
    <section
      data-tone="sober"
      aria-labelledby="coroane-titlu"
      className="bg-page text-content px-gutter py-6"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <h2 id="coroane-titlu" className="text-body font-sans">
          Coroane și aranjamente funerare
        </h2>
        <Link
          href="/coroane"
          className="text-accent hover:text-accent-hover inline-flex min-h-12 items-center gap-2 underline underline-offset-4"
        >
          Vezi coroanele
          <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
