import type { Viewport } from "next";
import { ShopShell } from "@/components/shop/ShopShell";
import { themeColors } from "@/lib/themeColors";

export const viewport: Viewport = {
  // Bara de status are culoarea antetului.
  themeColor: themeColors.pageSober,
};

/** Coroanele au propriul grup de rute, ca antetul și bara de jos să fie și ele închise. */
export default function WreathsLayout({ children }: LayoutProps<"/">) {
  return <ShopShell tone="sober">{children}</ShopShell>;
}
