import type { Metadata } from "next";
import { InProgress } from "@/components/shop/InProgress";

export const metadata: Metadata = { title: "Coroane" };

export default function WreathsPage() {
  return (
    <InProgress title="Coroane">
      Pagina pentru coroane și aranjamente funerare este în lucru.
    </InProgress>
  );
}
