import { useRef, type RefObject } from "react";
import { Button } from "@/components/ui/Button";
import { MIN_FLOWERS } from "@/lib/bouquet/config";
import { formatFlowers } from "@/lib/bouquet/rules";

interface VaseActionsProps {
  isWrapped: boolean;
  /** Destule flori și un ambalaj disponibil. */
  canWrap: boolean;
  hasWrap: boolean;
  canAddExample: boolean;
  isEmpty: boolean;
  onWrap: (isWrapped: boolean) => void;
  onExample: () => void;
  onEmpty: () => void;
}

/** Cele trei butoane ale vazei și o propoziție despre ce urmează. */
export function VaseActions(props: VaseActionsProps) {
  const { isWrapped, canWrap, hasWrap, canAddExample, isEmpty } = props;
  const { onWrap, onExample, onEmpty } = props;
  const wrapRef = useRef<HTMLButtonElement>(null);
  const exampleRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="px-gutter grid gap-2 py-2 md:px-0 landscape:px-0">
      <div className="flex flex-wrap gap-2">
        <Button
          ref={wrapRef}
          disabled={!canWrap}
          aria-describedby="vaza-nota"
          onClick={() => onWrap(!isWrapped)}
          className="max-md:portrait:w-full"
        >
          {isWrapped ? "Înapoi în vază" : "Ambalează buchetul"}
        </Button>
        <Button
          ref={exampleRef}
          tone="soft"
          shape="compact"
          disabled={isWrapped || !canAddExample}
          onClick={() => {
            onExample();
            focusAfterRender(wrapRef);
          }}
          className="flex-auto md:flex-none"
        >
          Pune un exemplu
        </Button>
        <Button
          tone="soft"
          shape="compact"
          disabled={isWrapped || isEmpty}
          onClick={() => {
            onEmpty();
            focusAfterRender(exampleRef);
          }}
          className="flex-auto md:flex-none"
        >
          Golește vaza
        </Button>
      </div>
      <p id="vaza-nota" role="status" className="min-h-[2lh] text-sm md:min-h-[1lh]">
        {isWrapped && (
          <>
            <strong className="text-success">Gata. Așa arată buchetul ambalat.</strong> Ca să
            schimbi florile, pune-l înapoi în vază.
          </>
        )}
        {!isWrapped && !hasWrap && "Momentan nu avem ambalaje în stoc."}
        {!isWrapped && hasWrap && !canWrap && `Îl poți ambala de la ${formatFlowers(MIN_FLOWERS)}.`}
      </p>
    </div>
  );
}

/**
 * Exemplul și golirea își dezactivează propriul buton, iar tastatura și-ar pierde locul. Mutăm
 * focusul pe următorul, după ce React l-a activat.
 */
function focusAfterRender(button: RefObject<HTMLButtonElement | null>) {
  requestAnimationFrame(() => button.current?.focus({ preventScroll: true }));
}
