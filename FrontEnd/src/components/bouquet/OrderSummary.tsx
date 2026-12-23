import { countOf, formatStems } from "@/lib/bouquet/rules";
import { formatPrice } from "@/lib/format";
import type { BouquetItem, StemCounts, Wrap } from "@/lib/types/bouquet";

export interface BouquetOrder {
  items: BouquetItem[];
  counts: StemCounts;
  wrap: Wrap | undefined;
  note: string;
  price: number;
}

/** Lista de fire, ambalajul și totalul. Apare înainte și după trimitere. */
export function OrderSummary({ items, counts, wrap, price }: BouquetOrder) {
  const chosen = items.filter((item) => countOf(counts, item.slug) > 0);

  return (
    <dl className="grid gap-2">
      {chosen.map((item) => {
        const count = countOf(counts, item.slug);
        return (
          <Row
            key={item.id}
            label={`${item.name}, ${formatStems(count)}`}
            price={count * item.priceInBani}
          />
        );
      })}
      {wrap && <Row label={wrap.name} price={wrap.priceInBani} />}
      <div className="border-line border-t pt-2 font-semibold">
        <Row label="Total estimat" price={price} />
      </div>
    </dl>
  );
}

function Row({ label, price }: { label: string; price: number }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{label}</dt>
      <dd className="shrink-0">{formatPrice(price)}</dd>
    </div>
  );
}
