import { useCallback, useSyncExternalStore } from "react";

/**
 * Spune dacă ecranul respectă o condiție CSS și anunță când se schimbă.
 * Pe server ecranul nu se cunoaște, deci răspunsul este null.
 */
export function useMediaQuery(query: string): boolean | null {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore<boolean | null>(
    subscribe,
    () => window.matchMedia(query).matches,
    () => null,
  );
}
