import type { Metadata } from "next";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SampleNote } from "@/components/product/SampleNote";
import { ButtonLink } from "@/components/ui/Button";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Flori",
  description:
    "Buchete de la Bliss Flower Boutique, cu livrare la domiciliu sau ridicare personală.",
};

export default async function FlowersPage() {
  const products = await getProducts("flori");

  return (
    <div className="px-gutter max-w-shop mx-auto grid w-full gap-6 py-6">
      <h1>Flori</h1>
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="grid justify-items-start gap-4">
          <p>Momentan nu avem buchete aici. Revino în curând.</p>
          <ButtonLink href="/">Înapoi la început</ButtonLink>
        </div>
      )}
      {products.some((product) => product.isSample) && <SampleNote />}
    </div>
  );
}
