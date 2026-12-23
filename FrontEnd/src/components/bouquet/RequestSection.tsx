import { Button } from "@/components/ui/Button";
import { MAX_NOTE_LENGTH } from "@/lib/bouquet/config";
import { countOf } from "@/lib/bouquet/rules";
import { OrderSummary, type BouquetOrder } from "./OrderSummary";

export const REQUEST_SECTION_ID = "finalizare";

interface RequestSectionProps extends BouquetOrder {
  onNoteChange: (note: string) => void;
  onSubmit: () => void;
}

/** Bilețelul, rezumatul și trimiterea. */
export function RequestSection({ onNoteChange, onSubmit, ...order }: RequestSectionProps) {
  const hasFlower = order.items.some(
    (item) => item.kind === "floare" && countOf(order.counts, item.slug) > 0,
  );

  return (
    <section
      id={REQUEST_SECTION_ID}
      aria-labelledby="finalizare-titlu"
      className="px-gutter mx-auto grid w-full max-w-7xl scroll-mt-4 gap-6 py-8"
    >
      <h2 id="finalizare-titlu">Finalizează buchetul</h2>
      <form
        className="grid gap-6 md:grid-cols-2 md:gap-8"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <div className="grid content-start gap-2">
          <label htmlFor="biletel" className="font-semibold">
            Mesaj pentru bilețel (opțional)
          </label>
          <textarea
            id="biletel"
            rows={4}
            maxLength={MAX_NOTE_LENGTH}
            value={order.note}
            onChange={(event) => onNoteChange(event.target.value)}
            aria-describedby="biletel-limita"
            className="border-accent rounded-md border p-4"
          />
          <p id="biletel-limita" className="text-sm">
            {order.note.length} din {MAX_NOTE_LENGTH} de caractere
          </p>
        </div>
        <div className="grid content-start gap-4">
          <h3 className="font-semibold">Rezumat</h3>
          <OrderSummary {...order} />
          <Button type="submit" disabled={!hasFlower} aria-describedby="trimite-nota">
            Trimite cererea
          </Button>
          <p id="trimite-nota" className="text-sm">
            {hasFlower ? "Plata se face la primire." : "Alege cel puțin o floare ca să trimiți."}
          </p>
        </div>
      </form>
    </section>
  );
}
