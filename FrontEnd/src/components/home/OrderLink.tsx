import type { ComponentProps } from "react";
import { ButtonLink } from "@/components/ui/Button";

type OrderLinkProps = Pick<ComponentProps<typeof ButtonLink>, "className" | "shape" | "tone">;

/** Același buton de comandă în hero, în bara lipită și la Contact. */
export function OrderLink({ className, shape, tone = "strong" }: OrderLinkProps) {
  return (
    <ButtonLink href="/flori" tone={tone} shape={shape} className={className}>
      Comandă un buchet
    </ButtonLink>
  );
}
