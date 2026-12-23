import type { Metadata, Viewport } from "next";
import { StockManager } from "@/components/admin/StockManager";
import { getBouquetItems, getWraps } from "@/lib/api";
import { themeColors } from "@/lib/themeColors";

export const metadata: Metadata = { title: "Stoc (demo)" };

export const viewport: Viewport = { themeColor: themeColors.page };

/** Există doar în development: „.dev.tsx” nu este recunoscut la build. Vezi next.config.ts. */
export default async function StockPage() {
  const [items, wraps] = await Promise.all([getBouquetItems(), getWraps()]);

  return (
    <main>
      <StockManager items={items} wraps={wraps} />
    </main>
  );
}
