import type { ReactNode } from "react";
import { ShopHeader } from "./ShopHeader";
import { ShopTabBar } from "./ShopTabBar";
import type { ShopTone } from "./tone";

interface ShopShellProps {
  tone?: ShopTone;
  children: ReactNode;
}

/** Cadrul magazinului: antet, conținut, bara de jos. Culorile tonului sunt în globals.css. */
export function ShopShell({ tone = "light", children }: ShopShellProps) {
  return (
    <div data-tone={tone} className="bg-surface text-content flex min-h-dvh flex-col">
      <ShopHeader tone={tone} />
      <main className="flex flex-1 flex-col">{children}</main>
      <ShopTabBar />
    </div>
  );
}
