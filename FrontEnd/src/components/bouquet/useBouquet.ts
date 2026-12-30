import { useReducer } from "react";
import { fillExample } from "@/lib/bouquet/example";
import { addStem, fitToStock, removeStem } from "@/lib/bouquet/rules";
import type { BouquetItem, StemCounts } from "@/lib/types/bouquet";

interface BouquetState {
  counts: StemCounts;
  wrapId: string | undefined;
  isWrapped: boolean;
}

type BouquetAction =
  | { type: "add" | "remove"; items: BouquetItem[]; slug: string }
  | { type: "example"; items: BouquetItem[] }
  | { type: "empty" }
  | { type: "chooseWrap"; wrapId: string }
  | { type: "setWrapped"; isWrapped: boolean };

/** Limitele se verifică aici, pe starea cea mai nouă: apăsările rapide nu le pot depăși. */
function reduce(state: BouquetState, action: BouquetAction): BouquetState {
  if (action.type === "chooseWrap") return { ...state, wrapId: action.wrapId };
  if (action.type === "setWrapped") return { ...state, isWrapped: action.isWrapped };
  // Un buchet ambalat nu se mai schimbă până nu se întoarce în vază.
  if (state.isWrapped) return state;
  if (action.type === "empty") return { ...state, counts: {} };

  const { items } = action;
  const counts = fitToStock(state.counts, items);
  if (action.type === "example") return { ...state, counts: fillExample(counts, items) };
  const item = items.find(({ slug }) => slug === action.slug);
  if (!item) return state;
  return {
    ...state,
    counts: action.type === "add" ? addStem(counts, items, item) : removeStem(counts, item),
  };
}

/** items sunt cele de acum: dacă stocul scade între timp, compoziția se reduce singură. */
export function useBouquet(items: BouquetItem[]) {
  const [state, dispatch] = useReducer(reduce, {
    counts: {},
    wrapId: undefined,
    isWrapped: false,
  });
  const counts = fitToStock(state.counts, items);

  return {
    counts,
    wrapId: state.wrapId,
    isWrapped: state.isWrapped,
    add: (slug: string) => dispatch({ type: "add", items, slug }),
    remove: (slug: string) => dispatch({ type: "remove", items, slug }),
    putExample: () => dispatch({ type: "example", items }),
    empty: () => dispatch({ type: "empty" }),
    chooseWrap: (wrapId: string) => dispatch({ type: "chooseWrap", wrapId }),
    setWrapped: (isWrapped: boolean) => dispatch({ type: "setWrapped", isWrapped }),
  };
}
