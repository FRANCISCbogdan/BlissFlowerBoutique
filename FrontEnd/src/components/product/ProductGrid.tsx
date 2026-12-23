import type { Product } from "@/lib/types/product";
import { ProductCard } from "./ProductCard";

const gridStyles = "grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4";
const SKELETON_CARDS = 4;

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className={gridStyles}>
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

/** Aceeași grilă, cu forme goale, cât timp se încarcă produsele. */
export function ProductGridSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Se încarcă buchetele</span>
      <div aria-hidden="true" className={gridStyles}>
        {Array.from({ length: SKELETON_CARDS }, (_, index) => (
          <div key={index} className="bg-pal aspect-4/5 animate-pulse rounded-lg" />
        ))}
      </div>
    </div>
  );
}
