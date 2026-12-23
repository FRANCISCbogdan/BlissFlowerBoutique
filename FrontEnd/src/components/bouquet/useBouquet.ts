import { useReducer } from "react";
import { addStem, fitToStock, removeStem } from "@/lib/bouquet/rules";
import type { BouquetItem, StemCounts } from "@/lib/types/bouquet";

/** De unde pornește un fir: poza apăsată, în procente din scenă, față de centrul ei. */
export interface StemOrigin {
  x: number;
  y: number;
  width: number;
}

interface BouquetState {
  counts: StemCounts;
  wrapId: string | undefined;
  /** Ultima poziție a pozei apăsate, pentru fiecare fir în parte. */
  origins: Readonly<Record<string, StemOrigin>>;
}

type BouquetAction =
  | { type: "add"; items: BouquetItem[]; item: BouquetItem; origin: StemOrigin | null }
  | { type: "remove"; items: BouquetItem[]; item: BouquetItem }
  | { type: "wrap"; wrapId: string };

/** Limitele se verifică aici, pe starea cea mai nouă: apăsările rapide nu le pot depăși. */
function reduce(state: BouquetState, action: BouquetAction): BouquetState {
  switch (action.type) {
    case "add": {
      const counts = addStem(fitToStock(state.counts, action.items), action.item);
      if (counts === state.counts) return state;
      const origins = action.origin
        ? { ...state.origins, [action.item.slug]: action.origin }
        : state.origins;
      return { ...state, counts, origins };
    }
    case "remove":
      return {
        ...state,
        counts: removeStem(fitToStock(state.counts, action.items), action.item),
      };
    case "wrap":
      return { ...state, wrapId: action.wrapId };
  }
}

/** items sunt cele de acum: dacă stocul scade între timp, compoziția se reduce singură. */
export function useBouquet(items: BouquetItem[]) {
  const [state, dispatch] = useReducer(reduce, { counts: {}, wrapId: undefined, origins: {} });

  return {
    ...state,
    counts: fitToStock(state.counts, items),
    add: (item: BouquetItem, origin: StemOrigin | null) =>
      dispatch({ type: "add", items, item, origin }),
    remove: (item: BouquetItem) => dispatch({ type: "remove", items, item }),
    chooseWrap: (wrapId: string) => dispatch({ type: "wrap", wrapId }),
  };
}
