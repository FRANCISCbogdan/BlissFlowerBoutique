import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bliss Flower Boutique | Florăria mov",
  description:
    "Comanzi buchete online de la florăria mov, cu livrare la domiciliu sau ridicare personală. Plătești la primire.",
};

export const viewport: Viewport = {
  // Aceeași valoare ca --color-noapte. Un meta tag nu poate citi variabile CSS.
  themeColor: "#35124f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className={`${fontVariables} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
