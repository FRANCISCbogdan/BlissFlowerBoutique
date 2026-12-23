import type { BouquetItem, StemCounts } from "@/lib/types/bouquet";
import { StemCard } from "./StemCard";

interface StemPickerProps {
  items: BouquetItem[];
  counts: StemCounts;
  onAdd: (item: BouquetItem, photo: HTMLElement | null) => void;
  onRemove: (item: BouquetItem) => void;
}

/** Rând orizontal pe telefon; pe tabletă trec pe rândul următor, iar pe calculator sunt trei pe rând. */
export const pickerRow =
  "px-gutter flex gap-2 overflow-x-auto overscroll-x-contain py-2 md:flex-wrap md:gap-4 md:px-0 landscape:px-0 lg:grid lg:grid-cols-3 lg:gap-y-6 lg:py-6";

export function StemPicker({ items, counts, onAdd, onRemove }: StemPickerProps) {
  if (items.length === 0) {
    return <p className="px-gutter py-4 md:px-0">Momentan nu avem nimic aici.</p>;
  }
  return (
    <ul className={pickerRow}>
      {items.map((item) => (
        <li key={item.id} className="w-stem-card shrink-0 lg:w-auto">
          <StemCard item={item} counts={counts} onAdd={onAdd} onRemove={onRemove} />
        </li>
      ))}
    </ul>
  );
}
