export type StemKind = "floare" | "verdeata";
export type StemSize = "mic" | "mediu" | "mare";

/** Un fir care se poate pune în buchet: o floare sau o ramură de verdeață. */
export interface BouquetItem {
  id: string;
  slug: string;
  name: string;
  kind: StemKind;
  /** Una sau mai multe poze ale aceluiași fir. Se folosesc pe rând, ca florile să nu fie identice. */
  images: [string, ...string[]];
  /** Prețul unui fir, în bani. */
  priceInBani: number;
  /** Câte fire sunt în florărie. 0 = se vede, dar nu se poate alege. */
  stock: number;
  /** În sezon / la vânzare. false = nu apare deloc, indiferent de stoc. */
  isActive: boolean;
  size: StemSize;
  /** true = date de exemplu. */
  isSample: boolean;
}

export interface Wrap {
  id: string;
  name: string;
  /** Cele două imagini au aceeași ramă pătrată; florile stau între ele. */
  backImage: string;
  frontImage: string;
  priceInBani: number;
  /** Câte bucăți sunt. 0 = se vede, dar nu se poate alege. */
  stock: number;
  isActive: boolean;
  isSample: boolean;
}

/** Compoziția: câte fire din fiecare, după slug. */
export type StemCounts = Readonly<Record<string, number>>;
