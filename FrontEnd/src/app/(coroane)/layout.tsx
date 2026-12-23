import type { Viewport } from "next";
import { ShopShell } from "@/components/shop/ShopShell";

export const viewport: Viewport = {
  // Aceeași valoare ca --color-ink: bara de status are culoarea antetului.
  themeColor: "#24102f",
};

/** Coroanele au propriul grup de rute, ca antetul și bara de jos să fie și ele închise. */
export default function WreathsLayout({ children }: LayoutProps<"/">) {
  return <ShopShell tone="sober">{children}</ShopShell>;
}
