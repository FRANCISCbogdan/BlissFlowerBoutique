import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bliss Flower Boutique | Florăria mov",
    template: "%s | Bliss Flower Boutique",
  },
  description:
    "Comanzi buchete online de la florăria mov, cu livrare la domiciliu sau ridicare personală. Plătești la primire.",
};

export const viewport: Viewport = {
  // Aceeași valoare ca --color-liliac, fundalul din hero. Un meta tag nu poate citi variabile CSS.
  themeColor: "#cdbfe3",
  // Pagina ajunge până în marginile ecranului pe iPhone; safe-area din globals.css o ferește.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className={`${fontVariables} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
