import { Flower2, Ribbon, ShoppingBag, WandSparkles, type LucideIcon } from "lucide-react";

interface NavItem {
  href: "/flori" | "/coroane" | "/buchetul-tau" | "/cos";
  label: string;
  Icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { href: "/flori", label: "Flori", Icon: Flower2 },
  { href: "/coroane", label: "Coroane", Icon: Ribbon },
  { href: "/buchetul-tau", label: "Buchetul tău", Icon: WandSparkles },
  { href: "/cos", label: "Coș", Icon: ShoppingBag },
];
