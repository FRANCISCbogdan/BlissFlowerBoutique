"use client";

import { CatalogError } from "@/components/product/CatalogError";

export default function CustomBouquetError(props: { error: unknown; retry: () => void }) {
  return <CatalogError title="Nu am putut încărca florile" {...props} />;
}
