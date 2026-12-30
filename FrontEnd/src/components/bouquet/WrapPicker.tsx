import Image from "next/image";
import { lowStockMessage } from "@/lib/bouquet/rules";
import { formatPrice } from "@/lib/format";
import type { Wrap } from "@/lib/types/bouquet";
import { pickerRow } from "./StemPicker";

interface WrapPickerProps {
  wraps: Wrap[];
  selectedId: string | undefined;
  onChoose: (wrapId: string) => void;
}

/** Un singur ambalaj odată, deci butoane radio adevărate, ascunse sub poze. */
export function WrapPicker({ wraps, selectedId, onChoose }: WrapPickerProps) {
  if (wraps.length === 0) {
    return <p className="px-gutter py-4 md:px-0">Momentan nu avem ambalaje.</p>;
  }
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Alege ambalajul</legend>
      <div className={pickerRow}>
        {wraps.map((wrap) => (
          <label
            key={wrap.id}
            className="w-stem-card has-checked:border-accent has-focus-visible:outline-accent relative grid shrink-0 cursor-pointer justify-items-center rounded-lg border-2 border-transparent py-2 text-center text-xs has-focus-visible:outline-3 has-disabled:cursor-not-allowed lg:w-auto lg:text-sm"
          >
            <input
              type="radio"
              name="ambalaj"
              value={wrap.id}
              checked={wrap.id === selectedId}
              disabled={wrap.stock <= 0}
              onChange={() => onChoose(wrap.id)}
              className="sr-only"
            />
            <span
              className={`bg-photo relative size-20 overflow-hidden rounded-full lg:size-28 ${wrap.stock <= 0 ? "opacity-50" : ""}`}
            >
              <Image src={wrap.backImage} alt="" fill sizes="7rem" className="object-contain p-2" />
              <Image
                src={wrap.frontImage}
                alt=""
                fill
                sizes="7rem"
                className="object-contain p-2"
              />
            </span>
            <span className="mt-1 font-semibold">{wrap.name}</span>
            <span>{formatPrice(wrap.priceInBani)}</span>
            <span className="text-accent h-4 font-semibold">{lowStockMessage(wrap.stock)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
