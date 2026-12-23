import type { Metadata } from "next";
import { InProgress } from "@/components/shop/InProgress";

export const metadata: Metadata = { title: "Buchetul tău" };

export default function CustomBouquetPage() {
  return (
    <InProgress title="Buchetul tău">
      Aici vei putea compune propriul buchet. Pagina este în lucru.
    </InProgress>
  );
}
