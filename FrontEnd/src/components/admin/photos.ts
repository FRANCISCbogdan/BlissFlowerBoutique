import type { BouquetItem, StemKind } from "@/lib/types/bouquet";

export interface PhotoOption {
  src: string;
  kind: StemKind;
  label: string;
}

/** Pozele care există deja în catalog. Încărcarea unora noi vine odată cu backend-ul. */
export function listPhotos(items: BouquetItem[]): PhotoOption[] {
  return items.flatMap(({ images, kind, name }) =>
    images.map((src, index) => ({
      src,
      kind,
      label: index === 0 ? name : `${name}, poza ${index + 1}`,
    })),
  );
}
