import type { Viewport } from "next";
import { ShopShell } from "@/components/shop/ShopShell";

export const viewport: Viewport = {
  // Aceeași valoare ca --color-alb: bara de status are culoarea antetului.
  themeColor: "#ffffff",
};

export default function ShopLayout({ children }: LayoutProps<"/">) {
  return <ShopShell>{children}</ShopShell>;
}
