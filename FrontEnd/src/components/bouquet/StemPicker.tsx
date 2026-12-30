import { canAdd, countOf, stemMessage } from "@/lib/bouquet/rules";
import type { BouquetItem, StemCounts } from "@/lib/types/bouquet";
import { StemCard } from "./StemCard";

interface StemPickerProps {
  /** Toate firele de un fel: doar flori sau doar verdeață. Limita se numără între ele. */
  items: BouquetItem[];
  counts: StemCounts;
  /** Buchetul este ambalat: alegerile se văd, dar nu se pot schimba. */
  isLocked: boolean;
  onAdd: (slug: string) => void;
  onRemove: (slug: string) => void;
}

/** Rând orizontal pe telefon; pe tabletă trec pe rândul următor, iar pe calculator sunt trei sau patru pe rând. */
export const pickerRow =
  "px-gutter flex gap-2 overflow-x-auto overscroll-x-contain py-2 md:flex-wrap md:gap-4 md:px-0 landscape:px-0 lg:grid lg:grid-cols-3 lg:gap-y-6 lg:py-6 xl:grid-cols-4 xl:gap-x-2";

export function StemPicker({ items, counts, isLocked, onAdd, onRemove }: StemPickerProps) {
  if (items.length === 0) {
    return <p className="px-gutter py-4 md:px-0">Momentan nu avem nimic aici.</p>;
  }
  return (
    <ul className={`${pickerRow} duration-base transition-opacity ${isLocked ? "opacity-50" : ""}`}>
      {items.map((item) => (
        <li key={item.id} className="w-stem-card shrink-0 lg:w-auto">
          <StemCard
            item={item}
            count={countOf(counts, item.slug)}
            isAddable={canAdd(counts, items, item)}
            message={stemMessage(counts, items, item)}
            isLocked={isLocked}
            onAdd={onAdd}
            onRemove={onRemove}
          />
        </li>
      ))}
    </ul>
  );
}
