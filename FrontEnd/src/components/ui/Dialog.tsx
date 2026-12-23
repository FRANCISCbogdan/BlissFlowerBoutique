import { useId, useLayoutEffect, useRef, type ReactNode } from "react";

interface DialogProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Fereastră peste pagină. Se montează doar cât e deschisă, deci conținutul pornește mereu curat.
 * <dialog> nativ: ține focusul înăuntru, se închide cu Escape și dă focusul înapoi.
 */
export function Dialog({ title, onClose, children }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();

  // Layout effect: close() trebuie să ruleze cât fereastra mai e în pagină, ca browserul să dea
  // focusul înapoi pe butonul care a deschis-o. Focusul începe pe titlu, nu pe primul câmp:
  // tastatura telefonului nu acoperă formularul din prima.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    titleRef.current?.setAttribute("autofocus", "");
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="bg-surface text-content backdrop:bg-overlay/60 m-auto max-h-[92dvh] w-[min(92vw,32rem)] overflow-y-auto overscroll-contain rounded-lg p-4 md:p-6"
    >
      <h2 ref={titleRef} id={titleId} tabIndex={-1} className="mb-4 outline-none">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
