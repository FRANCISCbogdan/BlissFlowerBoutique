import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/product/ProductDetails";
import { getProduct, getProducts } from "@/lib/api";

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

  return <ProductDetails product={product} />;
}
