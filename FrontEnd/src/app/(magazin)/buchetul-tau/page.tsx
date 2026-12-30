import type { Metadata } from "next";
import { BouquetCatalog } from "@/components/bouquet/BouquetCatalog";
import { getBouquetItems, getWraps } from "@/lib/api";

export const metadata: Metadata = {
  title: "Buchetul tău",
  description: "Alegi florile, verdeața și ambalajul și vezi buchetul crescând.",
};

export default async function CustomBouquetPage() {
  const [items, wraps] = await Promise.all([getBouquetItems(), getWraps()]);
  const hasSamples = [...items, ...wraps].some((option) => option.isSample);

  return (
    <>
      {/* Pe telefon titlul rămâne doar pentru cititoare de ecran: locul e al buchetului. */}
      <h1 className="px-gutter max-w-shop mx-auto w-full max-lg:sr-only lg:pb-4">Buchetul tău</h1>
      <BouquetCatalog items={items} wraps={wraps} />
      {hasSamples && (
        <p className="px-gutter max-w-shop text-content-muted mx-auto w-full pb-6 text-sm">
          Prețurile, stocurile, verdeața și ambalajele sunt de exemplu.
        </p>
      )}
    </>
  );
}
