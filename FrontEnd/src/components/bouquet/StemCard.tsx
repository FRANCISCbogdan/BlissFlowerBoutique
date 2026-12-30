import { Minus, Plus } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { canAdd, countOf, stockMessage } from "@/lib/bouquet/rules";
import { formatPrice } from "@/lib/format";
import type { BouquetItem, StemCounts } from "@/lib/types/bouquet";
import { StemImage } from "./StemImage";

interface StemCardProps {
  item: BouquetItem;
  counts: StemCounts;
  onAdd: (item: BouquetItem, photo: HTMLElement | null) => void;
  onRemove: (item: BouquetItem) => void;
}

/** Un fir din rândul de alegere: poză, nume, preț, stoc, minus și plus. */
export function StemCard({ item, counts, onAdd, onRemove }: StemCardProps) {
  const photoRef = useRef<HTMLSpanElement>(null);
  const minusRef = useRef<HTMLButtonElement>(null);
  const plusRef = useRef<HTMLButtonElement>(null);
  const pressed = useRef<"minus" | "plus" | null>(null);

  const count = countOf(counts, item.slug);
  const isAddable = canAdd(counts, item);
  const message = stockMessage(counts, item);
  const messageId = `stoc-${item.slug}`;

  // Butonul apăsat se dezactivează la limită. Mutăm focusul pe celălalt, ca tastatura să nu se piardă.
  useEffect(() => {
    if (pressed.current === "plus" && !isAddable) minusRef.current?.focus({ preventScroll: true });
    if (pressed.current === "minus" && count === 0) plusRef.current?.focus({ preventScroll: true });
    pressed.current = null;
  }, [count, isAddable]);

  // relative: textele sr-only rămân în rândul care derulează; altfel ar lăți pagina pe telefon.
  return (
    <div className="relative grid justify-items-center text-center text-xs lg:text-sm">
      <span
        ref={photoRef}
        className={`bg-photo grid size-14 place-items-center rounded-full lg:size-24 ${item.stock <= 0 ? "opacity-50" : ""}`}
      >
        <StemImage src={item.images[0]} className="size-12 lg:size-20" />
      </span>
      {/* Celelalte variante se descarcă de acum, ca floarea să nu zboare goală. */}
      {item.images.slice(1).map((src) => (
        <StemImage key={src} src={src} className="sr-only" isEager />
      ))}
      <h3 className="mt-1 font-semibold">{item.name}</h3>
      <p>{formatPrice(item.priceInBani)} / fir</p>
      <p id={messageId} role="status" className="text-accent h-4 font-semibold lg:h-5">
        {message}
      </p>
      <div className="flex items-center">
        <Button
          ref={minusRef}
          shape="round"
          tone="soft"
          aria-label={`Scoate un fir: ${item.name}`}
          disabled={count === 0}
          onClick={() => {
            pressed.current = "minus";
            onRemove(item);
          }}
        >
          <Minus aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </Button>
        <span className="w-8 text-base font-semibold">
          <span className="sr-only">În buchet: </span>
          {count}
        </span>
        <Button
          ref={plusRef}
          shape="round"
          disabled={!isAddable}
          aria-label={`Adaugă un fir: ${item.name}`}
          aria-describedby={messageId}
          onClick={() => {
            pressed.current = "plus";
            onAdd(item, photoRef.current);
          }}
        >
          <Plus aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </Button>
      </div>
    </div>
  );
}
