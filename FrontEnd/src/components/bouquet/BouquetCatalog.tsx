"use client";

import { useMemo } from "react";
import { useCatalog } from "@/lib/api/useCatalog";
import { onlyActive } from "@/lib/bouquet/rules";
import type { BouquetItem, Wrap } from "@/lib/types/bouquet";
import { BouquetBuilder } from "./BouquetBuilder";

interface BouquetCatalogProps {
  items: BouquetItem[];
  wraps: Wrap[];
}

/** Ia catalogul la zi și lasă în compunere doar ce este la vânzare. */
export function BouquetCatalog({ items, wraps }: BouquetCatalogProps) {
  const catalog = useCatalog(items, wraps);
  const activeItems = useMemo(() => onlyActive(catalog.items), [catalog.items]);
  const activeWraps = useMemo(() => onlyActive(catalog.wraps), [catalog.wraps]);

  if (activeItems.length === 0) {
    return (
      <p className="px-gutter max-w-shop mx-auto w-full py-6">
        Momentan nu avem flori pentru buchete la alegere. Revino în curând.
      </p>
    );
  }
  return <BouquetBuilder items={activeItems} wraps={activeWraps} />;
}
