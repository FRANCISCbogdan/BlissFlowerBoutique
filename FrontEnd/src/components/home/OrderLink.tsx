import { ButtonLink } from "@/components/ui/Button";

/** Același buton de comandă în hero, în bara lipită și la Contact. */
export function OrderLink({ className }: { className?: string }) {
  return (
    <ButtonLink href="/flori" tone="strong" className={className}>
      Comandă un buchet
    </ButtonLink>
  );
}
