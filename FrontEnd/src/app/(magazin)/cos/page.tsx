import type { Metadata } from "next";
import { InProgress } from "@/components/shop/InProgress";

export const metadata: Metadata = { title: "Coș" };

export default function CartPage() {
  return (
    <InProgress title="Coș">
      Coșul este în lucru. Deocamdată nu se pot trimite comenzi de pe site.
    </InProgress>
  );
}
