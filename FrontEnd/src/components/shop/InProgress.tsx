import type { ReactNode } from "react";

interface InProgressProps {
  title: string;
  children: ReactNode;
}

/** Pagină care nu este gata încă. */
export function InProgress({ title, children }: InProgressProps) {
  return (
    <div className="px-gutter py-section max-w-shop mx-auto grid w-full gap-4">
      <h1>{title}</h1>
      <p className="max-w-prose">{children}</p>
    </div>
  );
}
