import type { Metadata, Viewport } from "next";
import { BouquetHero } from "@/components/hero-bouquet/BouquetHero";
import { HomeContent } from "@/components/home/HomeContent";
import { themeColors } from "@/lib/themeColors";

export const metadata: Metadata = { title: "Varianta B (demo)" };

export const viewport: Viewport = { themeColor: themeColors.bouquetHero };

/**
 * Hero-ul vechi, păstrat pentru comparație. Există doar în development: „.dev.tsx” nu este
 * recunoscut la build. Vezi next.config.ts.
 */
export default function VariantBPage() {
  return (
    <>
      <BouquetHero />
      <HomeContent />
    </>
  );
}
