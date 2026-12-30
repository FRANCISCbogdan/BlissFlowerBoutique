import { useMemo, useSyncExternalStore } from "react";
import type { BouquetItem, Wrap } from "@/lib/types/bouquet";
import { applyState, readState, subscribe } from "./demo-catalog";
import { EMPTY_STATE } from "./demo-state";

/**
 * Catalogul la zi: datele de pe server plus modificările din /admin/stoc.
 * Pe server și la prima afișare sunt datele de bază, ca HTML-ul să coincidă.
 */
export function useCatalog(items: BouquetItem[], wraps: Wrap[]) {
  const state = useSyncExternalStore(subscribe, readState, () => EMPTY_STATE);
  return useMemo(() => applyState(items, wraps, state), [items, wraps, state]);
}
