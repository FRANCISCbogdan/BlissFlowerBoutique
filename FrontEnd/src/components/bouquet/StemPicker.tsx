import type { BouquetItem, StemCounts } from "@/lib/types/bouquet";
import { StemCard } from "./StemCard";

interface StemPickerProps {
  items: BouquetItem[];
  counts: StemCounts;
  onAdd: (item: BouquetItem, photo: HTMLElement | null) => void;
  onRemove: (item: BouquetItem) => void;
}

/** Rând orizontal pe telefon; pe ecran mare, elementele trec pe rândul următor. */
export const pickerRow =
  "px-gutter flex gap-2 overflow-x-auto overscroll-x-contain py-2 md:flex-wrap md:gap-4 md:px-0 landscape:px-0";

export function StemPicker({ items, counts, onAdd, onRemove }: StemPickerProps) {
  if (items.length === 0) {
    return <p className="px-gutter py-4 md:px-0">Momentan nu avem nimic aici.</p>;
  }
  return (
    <ul className={pickerRow}>
      {items.map((item) => (
        <li key={item.id} className="w-stem-card shrink-0">
          <StemCard item={item} counts={counts} onAdd={onAdd} onRemove={onRemove} />
        </li>
      ))}
    </ul>
  );
}
