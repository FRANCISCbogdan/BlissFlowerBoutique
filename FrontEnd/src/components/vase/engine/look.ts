import type { BouquetItem, VaseImage } from "../../../lib/types/bouquet.ts";
import { DEFAULT_LOOK } from "./settings.ts";

/** Datele din catalog de care are nevoie vaza. */
export type VaseItem = Pick<
  BouquetItem,
  "slug" | "name" | "kind" | "size" | "images" | "vaseImages"
>;

/** O poză a unui fir, cu toate valorile de desen completate. */
export interface Look {
  slug: string;
  name: string;
  kind: BouquetItem["kind"];
  src: string;
  /** Latura cea mai mare a pozei, în spațiul de desen. */
  maxSide: number;
  stemWidth: number;
  /** Cât din înălțimea pozei se desenează, de sus în jos. */
  keep: number;
  /** Unde este tulpina față de mijlocul pozei, ca parte din lățime. */
  stemOffset: number;
}

/**
 * Toate înfățișările unui fir. Ce lipsește din catalog se completează după mărime, deci o floare
 * nouă, adăugată doar cu nume, poză și mărime, apare corect în vază.
 */
export function resolveLooks(item: VaseItem): Look[] {
  const { slug, name, kind, size } = item;
  const defaults = DEFAULT_LOOK[kind];
  const images: VaseImage[] = item.vaseImages ?? item.images.map((src) => ({ src }));

  return images.map((image) => {
    const [keep, stemOffset] = image.cut ?? defaults.cut;
    return {
      slug,
      name,
      kind,
      src: image.src,
      maxSide: image.maxSide ?? defaults.maxSide[size],
      stemWidth: image.stemWidth ?? defaults.stemWidth[size],
      keep,
      stemOffset,
    };
  });
}

/**
 * Transformă o listă de slug-uri în înfățișări, în aceeași ordine. Un fir care se repetă își
 * folosește pozele pe rând. Un slug care nu mai este în catalog se sare.
 */
export function pickLooks(items: VaseItem[], slugs: string[]): Look[] {
  const looks = new Map(items.map((item) => [item.slug, resolveLooks(item)]));
  const used = new Map<string, number>();
  return slugs.flatMap((slug) => {
    const options = looks.get(slug) ?? [];
    const copy = used.get(slug) ?? 0;
    used.set(slug, copy + 1);
    return options.slice(copy % options.length || 0).slice(0, 1);
  });
}
