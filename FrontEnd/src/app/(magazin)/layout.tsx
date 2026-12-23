import type { Viewport } from "next";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { ShopTabBar } from "@/components/shop/ShopTabBar";

export const viewport: Viewport = {
  // Aceeași valoare ca --color-alb: bara de status are culoarea antetului.
  themeColor: "#ffffff",
};

export default function ShopLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <ShopHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <ShopTabBar />
    </div>
  );
}
