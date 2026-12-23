import { ButtonLink } from "@/components/ui/Button";
import { bouquetSize, formatStems } from "@/lib/bouquet/rules";
import { formatPrice } from "@/lib/format";
import { REQUEST_SECTION_ID } from "./RequestSection";

interface BouquetStatsProps {
  total: number;
  price: number;
}

/** Câte fire, ce mărime, cât costă. role="status": schimbările sunt și citite cu voce. */
export function BouquetStats({ total, price }: BouquetStatsProps) {
  return (
    <div className="max-md:px-gutter flex h-16 items-center justify-between gap-4 landscape:px-0">
      <div role="status" className="leading-tight">
        <p className="text-sm">
          {total === 0 ? "Alege prima floare" : `${formatStems(total)} · ${bouquetSize(total)}`}
        </p>
        <p className="text-accent font-semibold">Estimat {formatPrice(price)}</p>
      </div>
      <ButtonLink href={`#${REQUEST_SECTION_ID}`}>Continuă</ButtonLink>
    </div>
  );
}
