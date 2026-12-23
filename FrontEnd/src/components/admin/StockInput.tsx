import { Minus, Plus } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { lowStockMessage } from "@/lib/bouquet/rules";
import { MAX_STOCK, parseStock, STOCK_ERROR } from "@/lib/stock/rules";

interface StockInputProps {
  name: string;
  stock: number;
  onChange: (stock: number) => void;
}

/** Stocul, cu minus, plus sau scris. Ce scrii se salvează la Enter sau când ieși din câmp. */
export function StockInput({ name, stock, onChange }: StockInputProps) {
  /** Textul în lucru; null = câmpul arată stocul salvat. */
  const [draft, setDraft] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageId = useId();

  function save() {
    if (draft === null) return;
    const next = parseStock(draft);
    setDraft(null);
    setHasError(next === null);
    if (next !== null && next !== stock) onChange(next);
  }

  function step(by: 1 | -1) {
    const next = stock + by;
    setHasError(false);
    onChange(next);
    // Butonul apăsat se dezactivează la capăt; focusul rămâne în rând.
    if (next === 0 || next === MAX_STOCK) inputRef.current?.focus({ preventScroll: true });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        shape="round"
        tone="soft"
        aria-label={`Scade stocul: ${name}`}
        disabled={stock <= 0}
        onClick={() => step(-1)}
      >
        <Minus aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </Button>
      <input
        ref={inputRef}
        inputMode="numeric"
        autoComplete="off"
        aria-label={`Stoc: ${name}`}
        aria-describedby={messageId}
        aria-invalid={hasError}
        value={draft ?? stock}
        onChange={(event) => setDraft(event.target.value)}
        onFocus={(event) => event.target.select()}
        onBlur={save}
        onKeyDown={(event) => {
          if (event.key === "Enter") save();
          if (event.key === "Escape") setDraft(null);
        }}
        className="border-accent h-12 w-20 rounded-md border text-center font-semibold"
      />
      <Button
        shape="round"
        aria-label={`Crește stocul: ${name}`}
        disabled={stock >= MAX_STOCK}
        onClick={() => step(1)}
      >
        <Plus aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </Button>
      <p
        id={messageId}
        role="status"
        className={`text-accent text-sm font-semibold ${hasError ? "basis-full" : ""}`}
      >
        {hasError ? `${STOCK_ERROR} Am păstrat ${stock}.` : lowStockMessage(stock)}
      </p>
    </div>
  );
}
