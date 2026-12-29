import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types/product";
import { ProductPhoto } from "./ProductPhoto";

interface ProductCardProps {
  product: Product;
  isEager?: boolean;
}

/** Singurul stil de card din site: eticheta stă peste poză. Tot cardul este link. */
export function ProductCard({ product, isEager = false }: ProductCardProps) {
  return (
    <Link
      href={`/${product.category}/${product.slug}`}
      className="bg-photo duration-fast ease-out-soft relative block aspect-4/5 overflow-hidden rounded-lg transition active:scale-98"
    >
      <ProductPhoto
        photo={product.photo}
        isEager={isEager}
        sizes="(min-width: 80rem) 18rem, (min-width: 64rem) 22vw, 45vw"
        className="px-2 pt-2 pb-22 md:pb-18"
      />
      <span className="bg-tag text-on-tag absolute inset-x-2 bottom-2 flex flex-wrap justify-between gap-x-2 rounded-md px-2 py-2 text-sm font-semibold md:px-3 md:text-base">
        <span>{product.name}</span>
        <span className="text-tag-accent">{formatPrice(product.priceInBani)}</span>
      </span>
    </Link>
  );
}
