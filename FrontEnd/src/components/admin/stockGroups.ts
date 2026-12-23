import type { BouquetItem, Wrap } from "@/lib/types/bouquet";

/** Ce are nevoie un rând din listă, fie că e floare, verdeață sau ambalaj. */
export interface StockEntry {
  id: string;
  name: string;
  priceInBani: number;
  stock: number;
  isActive: boolean;
  /** Pozele așezate una peste alta: una la flori, spate și față la ambalaje. */
  layers: string[];
}

export function toGroups({ items, wraps }: { items: BouquetItem[]; wraps: Wrap[] }) {
  const stems = (kind: BouquetItem["kind"]): StockEntry[] =>
    items
      .filter((item) => item.kind === kind)
      .map((item) => ({ ...item, layers: [item.images[0]] }));

  return [
    { title: "Flori", entries: stems("floare") },
    { title: "Verdeață", entries: stems("verdeata") },
    {
      title: "Ambalaje",
      entries: wraps.map((wrap): StockEntry => ({
        ...wrap,
        layers: [wrap.backImage, wrap.frontImage],
      })),
    },
  ];
}
