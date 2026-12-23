import { ProductGridSkeleton } from "@/components/product/ProductGrid";

export default function WreathsLoading() {
  return (
    <div className="px-gutter mx-auto grid w-full max-w-7xl gap-6 py-6">
      <h1>Coroane</h1>
      <p>Coroane și aranjamente funerare.</p>
      <ProductGridSkeleton />
    </div>
  );
}
