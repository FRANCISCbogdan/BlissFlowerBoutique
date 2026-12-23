import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/product/ProductDetails";
import { getProduct, getProducts } from "@/lib/api";

/** Paginile acestor produse se generează la build. */
export async function generateStaticParams() {
  const products = await getProducts("coroane");
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/coroane/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct("coroane", slug);
  return product
    ? { title: product.name, description: product.description }
    : { title: "Coroană negăsită" };
}

export default async function WreathPage({ params }: PageProps<"/coroane/[slug]">) {
  const { slug } = await params;
  const product = await getProduct("coroane", slug);
  if (!product) notFound();

  return <ProductDetails product={product} />;
}
