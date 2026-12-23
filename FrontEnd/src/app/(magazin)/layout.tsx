import type { Viewport } from "next";
import { ShopShell } from "@/components/shop/ShopShell";
import { themeColors } from "@/lib/themeColors";

export const viewport: Viewport = {
  // Bara de status are culoarea antetului.
  themeColor: themeColors.page,
};

export default function ShopLayout({ children }: LayoutProps<"/">) {
  return <ShopShell>{children}</ShopShell>;
}
