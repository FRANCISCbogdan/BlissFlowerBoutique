"use client";

import { useState } from "react";
import { addItem, reset, setActive, updateStock } from "@/lib/api/demo-catalog";
import { useCatalog } from "@/lib/api/useCatalog";
import { matchesFilter, type StockFilter } from "@/lib/stock/rules";
import type { BouquetItem, Wrap } from "@/lib/types/bouquet";
import { AddItemDialog } from "./AddItemDialog";
import { listPhotos } from "./photos";
import { ResetDialog } from "./ResetDialog";
import { StockFilters } from "./StockFilters";
import { StockHeader } from "./StockHeader";
import { StockRow } from "./StockRow";
import { toGroups } from "./stockGroups";

interface StockManagerProps {
  items: BouquetItem[];
  wraps: Wrap[];
}

/** Leagă lista, filtrele și ferestrele de catalog. */
export function StockManager({ items, wraps }: StockManagerProps) {
  const catalog = useCatalog(items, wraps);
  const [filter, setFilter] = useState<StockFilter>("toate");
  // Ce se vedea când ai ales filtrul. Rândul nu dispare sub deget dacă stocul lui se schimbă.
  const [shownIds, setShownIds] = useState<ReadonlySet<string>>(new Set());
  const [openDialog, setOpenDialog] = useState<"add" | "reset" | null>(null);
  const [message, setMessage] = useState("");

  const all = [...catalog.items, ...catalog.wraps];
  const groups = toGroups(catalog)
    .map((group) => ({
      ...group,
      entries: group.entries.filter((entry) => filter === "toate" || shownIds.has(entry.id)),
    }))
    .filter((group) => group.entries.length > 0);

  function chooseFilter(next: StockFilter) {
    setFilter(next);
    setShownIds(
      new Set(all.filter((option) => matchesFilter(option, next)).map((option) => option.id)),
    );
  }

  function finish(text: string) {
    setOpenDialog(null);
    setFilter("toate");
    setMessage(text);
  }

  return (
    <div className="px-gutter mx-auto grid w-full max-w-3xl gap-4 py-4">
      <StockHeader onAdd={() => setOpenDialog("add")} onReset={() => setOpenDialog("reset")} />
      <p role="status" className="text-accent font-semibold empty:hidden">
        {message}
      </p>
      <StockFilters options={all} current={filter} onChoose={chooseFilter} />

      {groups.length === 0 && <p className="py-4">Nu e nimic aici acum.</p>}
      {groups.map(({ title, entries }) => (
        <section key={title} aria-label={title}>
          <h2 className="text-body font-sans font-semibold">{title}</h2>
          <ul>
            {entries.map((entry) => (
              <StockRow
                key={entry.id}
                entry={entry}
                onStockChange={(stock) => updateStock(entry.id, stock)}
                onActiveChange={(isActive) => setActive(entry.id, isActive)}
              />
            ))}
          </ul>
        </section>
      ))}

      {openDialog === "add" && (
        <AddItemDialog
          photos={listPhotos(items)}
          takenSlugs={catalog.items.map((item) => item.slug)}
          onClose={() => setOpenDialog(null)}
          onAdd={(item) => {
            addItem(item);
            finish(`Ai adăugat: ${item.name}.`);
          }}
        />
      )}
      {openDialog === "reset" && (
        <ResetDialog
          onClose={() => setOpenDialog(null)}
          onConfirm={() => {
            reset();
            finish("Datele demo sunt ca la început.");
          }}
        />
      )}
    </div>
  );
}
