import { ProductGridSkeleton } from "@/components/product/ProductGrid";

export default function FlowersLoading() {
  return (
    <div className="px-gutter mx-auto grid w-full max-w-7xl gap-6 py-6">
      <h1>Flori</h1>
      <ProductGridSkeleton />
    </div>
  );
}
