import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SampleNote } from "@/components/product/SampleNote";
import { getProducts } from "@/lib/api";
import { HomeSection } from "./HomeSection";
import { PhotoReveal } from "./PhotoReveal";

const FEATURED_COUNT = 4;

export async function FeaturedBouquets() {
  const products = (await getProducts("flori")).slice(0, FEATURED_COUNT);
  if (products.length === 0) return null;

  return (
    <HomeSection id="buchete" title="Buchete">
      <PhotoReveal>
        <ProductGrid products={products} isBelowFold />
      </PhotoReveal>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link
          href="/flori"
          className="text-accent hover:text-accent-hover duration-fast inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4 transition"
        >
          Vezi toate
          <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </Link>
        {products.some((product) => product.isSample) && <SampleNote />}
      </div>
    </HomeSection>
  );
}
