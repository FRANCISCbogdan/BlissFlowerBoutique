import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { OrderSummary, type BouquetOrder } from "./OrderSummary";

interface RequestConfirmationProps extends BouquetOrder {
  stage: ReactNode;
  onEdit: () => void;
}

/**
 * Ecranul de după „Trimite cererea”. Deocamdată nu pleacă nimic spre florărie,
 * iar textul spune asta. Se schimbă când avem backend.
 */
export function RequestConfirmation({ stage, onEdit, ...order }: RequestConfirmationProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="px-gutter max-w-shop mx-auto grid w-full gap-6 py-6 md:grid-cols-2 md:gap-8 landscape:grid-cols-2">
      <div className="min-w-0 self-start overflow-hidden rounded-lg">{stage}</div>
      <div className="grid content-start gap-4">
        <h2 ref={titleRef} tabIndex={-1} className="outline-none">
          Buchetul tău e gata
        </h2>
        <p className="bg-tint rounded-md p-4">
          Este o versiune de probă: cererea nu ajunge încă la florărie.
        </p>
        <OrderSummary {...order} />
        {order.note.trim() && (
          <div>
            <h3 className="font-semibold">Pe bilețel</h3>
            <p className="wrap-anywhere whitespace-pre-wrap">{order.note.trim()}</p>
          </div>
        )}
        <Button onClick={onEdit} className="justify-self-start">
          Modifică buchetul
        </Button>
      </div>
    </section>
  );
}
