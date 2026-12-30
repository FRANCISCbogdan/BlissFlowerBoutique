import { Button } from "@/components/ui/Button";
import { MAX_NOTE_LENGTH, MIN_FLOWERS } from "@/lib/bouquet/config";
import { formatFlowers, hasMinimumFlowers } from "@/lib/bouquet/rules";
import { OrderSummary, type BouquetOrder } from "./OrderSummary";

export const REQUEST_SECTION_ID = "finalizare";

interface RequestSectionProps extends BouquetOrder {
  onNoteChange: (note: string) => void;
  onSubmit: () => void;
}

/** Bilețelul, rezumatul și trimiterea. Pe ecran lat stă sub alegeri, lângă buchet. */
export function RequestSection({ onNoteChange, onSubmit, ...order }: RequestSectionProps) {
  const canSend = hasMinimumFlowers(order.counts, order.items);

  return (
    <section
      id={REQUEST_SECTION_ID}
      aria-labelledby="finalizare-titlu"
      className="px-gutter grid min-w-0 scroll-mt-4 gap-6 py-8 md:px-0 landscape:px-0"
    >
      <h2 id="finalizare-titlu">Finalizează buchetul</h2>
      <form
        className="grid gap-6"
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
          <p id="biletel-limita" className="text-content-muted text-sm">
            {order.note.length} din {MAX_NOTE_LENGTH} de caractere
          </p>
        </div>
        <div className="grid content-start gap-4">
          <h3 className="font-semibold">Rezumat</h3>
          <OrderSummary {...order} />
          <Button type="submit" disabled={!canSend} aria-describedby="trimite-nota">
            Trimite cererea
          </Button>
          <p id="trimite-nota" className="text-content-muted text-sm">
            {canSend
              ? "Plata se face la primire."
              : `Alege cel puțin ${formatFlowers(MIN_FLOWERS)} ca să trimiți. Verdeața nu se numără.`}
          </p>
        </div>
      </form>
    </section>
  );
}
