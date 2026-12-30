import type { BouquetItem, StemKind, VaseImage } from "../../lib/types/bouquet.ts";

export interface PhotoOption {
  src: string;
  kind: StemKind;
  label: string;
  /** Cum se desenează poza în vază. Mărimea lipsește: o alege omul, în formular. */
  vaseImages?: BouquetItem["vaseImages"];
}

/** Pozele care există deja în catalog. Încărcarea unora noi vine odată cu backend-ul. */
export function listPhotos(items: BouquetItem[]): PhotoOption[] {
  return items.flatMap((item) =>
    item.images.map((src, index) => ({
      src,
      kind: item.kind,
      label: index === 0 ? item.name : `${item.name}, poza ${index + 1}`,
      vaseImages: vaseImagesOf(item, index),
    })),
  );
}

/** Un fir cu o singură poză pe card poate avea mai multe în vază; altfel merg în pereche. */
function vaseImagesOf(
  { images, vaseImages }: BouquetItem,
  index: number,
): PhotoOption["vaseImages"] {
  if (!vaseImages) return undefined;
  const [first, ...others] = images.length === 1 ? vaseImages : vaseImages.slice(index, index + 1);
  return first && [withoutSize(first), ...others.map(withoutSize)];
}

const withoutSize = ({ src, cut }: VaseImage): VaseImage => (cut ? { src, cut } : { src });
