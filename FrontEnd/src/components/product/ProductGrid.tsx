import type { Product } from "@/lib/types/product";
import { ProductCard } from "./ProductCard";

const gridStyles = "grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4";
const SKELETON_CARDS = 4;
/** Câte carduri se văd de obicei fără scroll: două rânduri pe telefon, unul pe calculator. */
const EAGER_PHOTOS = 4;

interface ProductGridProps {
  products: Product[];
  /** Lista stă mai jos în pagină, deci nicio poză nu trebuie încărcată din prima. */
  isBelowFold?: boolean;
}

/** Primele poze se încarcă imediat; restul, când te apropii de ele. */
export function ProductGrid({ products, isBelowFold = false }: ProductGridProps) {
  return (
    <ul className={gridStyles}>
      {products.map((product, index) => (
        <li key={product.slug}>
          <ProductCard product={product} isEager={!isBelowFold && index < EAGER_PHOTOS} />
        </li>
      ))}
    </ul>
  );
}

/** Aceeași grilă, cu forme goale, cât timp se încarcă produsele. */
export function ProductGridSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Se încarcă produsele</span>
      <div aria-hidden="true" className={gridStyles}>
        {Array.from({ length: SKELETON_CARDS }, (_, index) => (
          <div key={index} className="bg-skeleton aspect-4/5 animate-pulse rounded-lg" />
        ))}
      </div>
    </div>
  );
}
