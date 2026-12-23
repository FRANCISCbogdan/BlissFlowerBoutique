import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface StockHeaderProps {
  onAdd: () => void;
  onReset: () => void;
}

export function StockHeader({ onAdd, onReset }: StockHeaderProps) {
  return (
    <header className="grid gap-2">
      <div className="flex items-center gap-4">
        <h1>Stoc</h1>
        <span className="bg-highlight text-on-highlight rounded-full px-4 py-1 font-semibold">
          Demo
        </span>
      </div>
      <p className="text-content-muted text-sm">
        Modificările rămân doar în acest browser și se văd în{" "}
        <Link
          href="/buchetul-tau"
          className="text-accent inline-flex min-h-11 items-center font-semibold underline"
        >
          Buchetul tău
        </Link>
      </p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={onAdd}>Adaugă floare</Button>
        <Button tone="soft" onClick={onReset}>
          Resetează datele demo
        </Button>
      </div>
    </header>
  );
}
