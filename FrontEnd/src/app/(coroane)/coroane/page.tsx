import type { Metadata } from "next";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SampleNote } from "@/components/product/SampleNote";
import { ButtonLink } from "@/components/ui/Button";
import { ClientText } from "@/components/ui/ClientText";
import { wreathsIntro } from "@/content/wreaths";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Coroane",
  description:
    "Coroane și aranjamente funerare de la Bliss Flower Boutique, cu livrare la domiciliu sau ridicare personală.",
};

export default async function WreathsPage() {
  const products = await getProducts("coroane");

  return (
    <div className="px-gutter max-w-shop mx-auto grid w-full gap-6 py-6">
      <h1>Coroane</h1>
      <p>Coroane și aranjamente funerare.</p>
      <p className="max-w-prose">
        <ClientText content={wreathsIntro} />
      </p>
      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="grid justify-items-start gap-4">
          <p>Momentan nu avem coroane aici.</p>
          <ButtonLink href="/">Înapoi la început</ButtonLink>
        </div>
      )}
      {products.some((product) => product.isSample) && <SampleNote />}
    </div>
  );
}
