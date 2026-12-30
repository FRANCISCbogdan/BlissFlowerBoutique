import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";

interface ResetDialogProps {
  onClose: () => void;
  onConfirm: () => void;
}

export function ResetDialog({ onClose, onConfirm }: ResetDialogProps) {
  return (
    <Dialog title="Resetezi datele demo?" onClose={onClose}>
      <p>Stocurile revin la valorile de exemplu, iar florile adăugate se șterg.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button onClick={onConfirm}>Resetează</Button>
        <Button tone="soft" onClick={onClose}>
          Renunță
        </Button>
      </div>
    </Dialog>
  );
}
