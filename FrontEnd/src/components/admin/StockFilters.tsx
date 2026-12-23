import { matchesFilter, type StockFilter } from "@/lib/stock/rules";

interface StockFiltersProps {
  options: { stock: number; isActive: boolean }[];
  current: StockFilter;
  onChoose: (filter: StockFilter) => void;
}

const filters: { id: StockFilter; label: string }[] = [
  { id: "toate", label: "Toate" },
  { id: "stoc-mic", label: "Stoc mic" },
  { id: "epuizate", label: "Epuizate" },
  { id: "ascunse", label: "Ascunse" },
];

/** Numerele se actualizează imediat; lista, când alegi din nou un filtru. */
export function StockFilters({ options, current, onChoose }: StockFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filtrează lista"
      className="grid grid-cols-2 gap-2 md:grid-cols-4"
    >
      {filters.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === current}
          onClick={() => onChoose(id)}
          className="border-line aria-pressed:border-accent aria-pressed:bg-hover aria-pressed:text-accent duration-fast flex min-h-12 cursor-pointer items-center justify-between rounded-md border-2 px-4 font-semibold transition"
        >
          {label}
          <span>{options.filter((option) => matchesFilter(option, id)).length}</span>
        </button>
      ))}
    </div>
  );
}
