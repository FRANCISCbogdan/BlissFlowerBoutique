import { Button } from "@/components/ui/Button";

/**
 * Pe telefon stă lipită deasupra barei de jos. Este sticky, deci la capătul paginii
 * își are locul ei sub descriere și nu acoperă textul.
 */
export function BuyBar() {
  return (
    <div className="bottom-tab-bar bg-surface border-line max-md:-mx-gutter max-md:px-gutter flex flex-row-reverse items-center justify-between gap-4 py-2 max-md:sticky max-md:z-10 max-md:mt-auto max-md:border-t md:flex-row md:justify-start">
      <Button disabled aria-describedby="cart-soon">
        Adaugă în coș
      </Button>
      <p id="cart-soon" className="text-content-muted text-sm">
        Coșul vine în curând
      </p>
    </div>
  );
}
