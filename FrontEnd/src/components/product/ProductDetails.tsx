import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types/product";
import { BuyBar } from "./BuyBar";
import { ProductPhoto } from "./ProductPhoto";
import { SampleNote } from "./SampleNote";

/** Pagina unui produs, aceeași pentru flori și coroane. */
export function ProductDetails({ product }: { product: Product }) {
  return (
    <article className="px-gutter max-w-shop mx-auto flex w-full flex-1 flex-col gap-4 md:grid md:flex-none md:grid-cols-2 md:gap-12 md:py-6">
      <div className="bg-photo h-product-photo relative overflow-hidden rounded-lg md:aspect-4/5 md:h-auto">
        <ProductPhoto
          photo={product.photo}
          sizes="(min-width: 80rem) 38rem, (min-width: 48rem) 45vw, 90vw"
          isMain
          className="p-4"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4">
        <h1 className="text-title">{product.name}</h1>
        <p className="text-accent text-2xl font-semibold">{formatPrice(product.priceInBani)}</p>
        <p className="max-w-prose">{product.description}</p>
        {product.isSample && <SampleNote />}
        <BuyBar />
      </div>
    </article>
  );
}

/** Aceeași așezare, cu forme goale, cât timp se încarcă produsul. */
export function ProductDetailsSkeleton() {
  return (
    <div
      role="status"
      className="px-gutter max-w-shop mx-auto grid w-full gap-4 md:grid-cols-2 md:gap-12 md:py-6"
    >
      <span className="sr-only">Se încarcă produsul</span>
      <div className="bg-skeleton h-product-photo animate-pulse rounded-lg md:aspect-4/5 md:h-auto" />
      <div className="grid content-start gap-4">
        <div className="bg-skeleton h-10 w-3/4 animate-pulse rounded-sm" />
        <div className="bg-skeleton h-8 w-1/3 animate-pulse rounded-sm" />
        <div className="bg-skeleton h-16 animate-pulse rounded-sm" />
      </div>
    </div>
  );
}
