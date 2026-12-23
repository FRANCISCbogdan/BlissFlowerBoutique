import type { BouquetItem, Wrap } from "@/lib/types/bouquet";
import { isValidStock } from "@/lib/stock/rules";
import { isDemoState, type DemoState } from "./demo-state";

/*
 * DEMO. Singurul loc care atinge localStorage. Ține doar diferențele față de datele de
 * exemplu, în browserul acesta. Când avem backend, funcțiile de scriere devin cereri REST,
 * iar fișierul dispare; componentele nu se schimbă.
 *
 * În producție nu citește și nu scrie nimic.
 */
const STORAGE_KEY = "bliss-demo-catalog";
const isDemo = process.env.NODE_ENV === "development";

type Change = DemoState["changes"][string];

export const EMPTY_STATE: DemoState = { changes: {}, added: [] };

// React cere același obiect cât timp datele nu s-au schimbat, deci ținem minte ultima citire.
let lastRaw: string | null = null;
let lastState = EMPTY_STATE;

export function readState(): DemoState {
  if (!isDemo) return EMPTY_STATE;
  const raw = readRaw();
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastState = parse(raw);
  }
  return lastState;
}

const listeners = new Set<() => void>();

/** Anunță pagina de aici la fiecare scriere; evenimentul „storage” le anunță pe cele din alte taburi. */
export function subscribe(listener: () => void): () => void {
  if (!isDemo) return () => undefined;
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function updateStock(id: string, stock: number): void {
  if (isValidStock(stock)) change(id, { stock });
}

export function setActive(id: string, isActive: boolean): void {
  change(id, { isActive });
}

export function addItem(item: BouquetItem): void {
  const state = readState();
  write({ ...state, added: [...state.added, item] });
}

export function reset(): void {
  write(EMPTY_STATE);
}

/** Datele de bază plus modificările. Funcție pură. */
export function applyState(items: BouquetItem[], wraps: Wrap[], { changes, added }: DemoState) {
  const update = <T extends { id: string }>(option: T): T => ({ ...option, ...changes[option.id] });
  return { items: [...items, ...added].map(update), wraps: wraps.map(update) };
}

function change(id: string, next: Change): void {
  const state = readState();
  write({ ...state, changes: { ...state.changes, [id]: { ...state.changes[id], ...next } } });
}

function write(state: DemoState): void {
  if (!isDemo) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  listeners.forEach((listener) => listener());
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // localStorage blocat din setările browserului
  }
}

/** Date stricate sau dintr-o versiune veche: pornim de la datele de exemplu. */
function parse(raw: string | null): DemoState {
  if (raw === null) return EMPTY_STATE;
  try {
    const value: unknown = JSON.parse(raw);
    return isDemoState(value) ? value : EMPTY_STATE;
  } catch {
    return EMPTY_STATE;
  }
}
