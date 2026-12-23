import type { BouquetItem, Wrap } from "@/lib/types/bouquet";
import type { Product, ProductCategory } from "@/lib/types/product";
import { sampleBouquetItems, sampleWraps } from "./sample-bouquet";
import { sampleProducts } from "./sample-products";

/*
 * Singurul loc din care paginile iau date. Funcțiile sunt async de pe acum, ca paginile
 * să nu se schimbe când în interior va fi un fetch către backend.
 */

export async function getProducts(category: ProductCategory): Promise<Product[]> {
  return sampleProducts.filter((product) => product.category === category);
}

/** Caută doar în categoria cerută: o coroană nu se deschide la /flori/[slug]. */
export async function getProduct(
  category: ProductCategory,
  slug: string,
): Promise<Product | undefined> {
  return sampleProducts.find((product) => product.category === category && product.slug === slug);
}

/** Firele pentru „Buchetul tău”: flori și verdeață, inclusiv cele inactive. */
export async function getBouquetItems(): Promise<BouquetItem[]> {
  return sampleBouquetItems;
}

export async function getWraps(): Promise<Wrap[]> {
  return sampleWraps;
}
