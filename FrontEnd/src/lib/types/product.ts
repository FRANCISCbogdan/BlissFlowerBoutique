export type ProductCategory = "flori" | "coroane";

export interface ProductPhoto {
  src: string;
  /** Descrierea pozei, în română. */
  alt: string;
  /** true = produs decupat, pe fundal transparent; false = poză întreagă. */
  isCutout: boolean;
}

export interface Product {
  slug: string;
  category: ProductCategory;
  name: string;
  description: string;
  /** Preț întreg, în bani: 24000 = 240 lei. Se afișează doar prin formatPrice. */
  priceInBani: number;
  photo: ProductPhoto;
  /** true = date de exemplu, nu un produs real din florărie. */
  isSample: boolean;
}
