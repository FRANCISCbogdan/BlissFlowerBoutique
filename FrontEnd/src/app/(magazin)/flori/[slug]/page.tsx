import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuyBar } from "@/components/product/BuyBar";
import { ProductPhoto } from "@/components/product/ProductPhoto";
import { SampleNote } from "@/components/product/SampleNote";
import { getProduct, getProducts } from "@/lib/api";
import { formatPrice } from "@/lib/format";

/** Paginile acestor produse se generează la build. */
export async function generateStaticParams() {
  const products = await getProducts("flori");
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/flori/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct("flori", slug);
  return product
    ? { title: product.name, description: product.description }
    : { title: "Buchet negăsit" };
}

export default async function FlowerPage({ params }: PageProps<"/flori/[slug]">) {
  const { slug } = await params;
  const product = await getProduct("flori", slug);
  if (!product) notFound();

  return (
    <article className="px-gutter mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 md:grid md:flex-none md:grid-cols-2 md:gap-12 md:py-6">
      <div className="bg-liliac h-product-photo relative overflow-hidden rounded-lg md:aspect-4/5 md:h-auto">
        <ProductPhoto
          photo={product.photo}
          sizes="(min-width: 80rem) 38rem, (min-width: 48rem) 45vw, 90vw"
          isMain
          className="p-4"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4">
        <h1 className="text-title">{product.name}</h1>
        <p className="text-mov text-2xl font-semibold">{formatPrice(product.priceInBani)}</p>
        <p className="max-w-prose">{product.description}</p>
        {product.isSample && <SampleNote />}
        <BuyBar />
      </div>
    </article>
  );
}
