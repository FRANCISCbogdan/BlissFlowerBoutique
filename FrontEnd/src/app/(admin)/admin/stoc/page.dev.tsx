import type { Metadata, Viewport } from "next";
import { StockManager } from "@/components/admin/StockManager";
import { getBouquetItems, getWraps } from "@/lib/api";

export const metadata: Metadata = { title: "Stoc (demo)" };

// Aceeași valoare ca --color-alb.
export const viewport: Viewport = { themeColor: "#ffffff" };

/** Există doar în development: „.dev.tsx” nu este recunoscut la build. Vezi next.config.ts. */
export default async function StockPage() {
  const [items, wraps] = await Promise.all([getBouquetItems(), getWraps()]);

  return (
    <main>
      <StockManager items={items} wraps={wraps} />
    </main>
  );
}
