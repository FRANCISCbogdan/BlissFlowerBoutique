import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/Button";

type OrderLinkProps = Pick<ComponentProps<typeof ButtonLink>, "className" | "shape">;

/** Același buton de comandă în hero, în bara lipită și la Contact. */
export function OrderLink({ className, shape }: OrderLinkProps) {
  return (
    <ButtonLink href="/flori" tone="strong" shape={shape} className={className}>
      Comandă un buchet
    </ButtonLink>
  );
}
