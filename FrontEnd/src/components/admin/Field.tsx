import type { ReactNode } from "react";

export const controlStyles = "border-accent bg-surface h-12 w-full rounded-md border px-4";

interface FieldProps {
  id: string;
  label: string;
  error?: string | undefined;
  children: ReactNode;
}

/** Eticheta, câmpul și eroarea lui. Câmpul leagă eroarea prin aria-describedby={`${id}-eroare`}. */
export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="grid content-start gap-1">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

export function FieldError({ id, error }: Pick<FieldProps, "id" | "error">) {
  return (
    <p id={`${id}-eroare`} role="status" className="text-accent text-sm font-semibold empty:hidden">
      {error}
    </p>
  );
}
