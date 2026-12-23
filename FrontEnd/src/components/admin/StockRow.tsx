import { StemImage } from "@/components/bouquet/StemImage";
import { Switch } from "@/components/ui/Switch";
import { formatPrice } from "@/lib/format";
import type { StockEntry } from "./stockGroups";
import { StockInput } from "./StockInput";

interface StockRowProps {
  entry: StockEntry;
  onStockChange: (stock: number) => void;
  onActiveChange: (isActive: boolean) => void;
}

export function StockRow({ entry, onStockChange, onActiveChange }: StockRowProps) {
  const { name, priceInBani, stock, isActive, layers } = entry;

  return (
    <li className="border-line grid gap-2 border-b py-4">
      <div className="flex items-center gap-4">
        <span
          className={`bg-photo grid size-14 shrink-0 place-items-center rounded-full ${isActive ? "" : "opacity-50"}`}
        >
          {layers.map((src) => (
            <StemImage key={src} src={src} className="col-start-1 row-start-1 size-12" />
          ))}
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <h3 className="font-semibold wrap-anywhere">{name}</h3>
          <p className="text-sm">{formatPrice(priceInBani)}</p>
        </div>
        <Switch label="La vânzare" subject={name} isOn={isActive} onChange={onActiveChange} />
      </div>
      <StockInput name={name} stock={stock} onChange={onStockChange} />
    </li>
  );
}
