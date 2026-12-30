import type { ClientContent } from "@/content/clientContent";

/** Afișează textul sau, dacă lipsește, un marcaj care nu poate fi trecut cu vederea. */
export function ClientText({ content }: { content: ClientContent }) {
  if (typeof content === "string") return content;
  return (
    <mark className="bg-highlight text-on-highlight rounded-sm box-decoration-clone px-2">
      De completat: {content.missing}
    </mark>
  );
}
