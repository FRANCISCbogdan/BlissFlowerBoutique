interface SwitchProps {
  label: string;
  /** Ce anume se comută, pentru cititoarele de ecran: „Trandafir alb”. */
  subject: string;
  isOn: boolean;
  onChange: (isOn: boolean) => void;
}

/** Comutator pornit/oprit. Poziția butonului spune starea, nu doar culoarea. */
export function Switch({ label, subject, isOn, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={`${label}: ${subject}`}
      onClick={() => onChange(!isOn)}
      className="group flex min-h-12 cursor-pointer touch-manipulation items-center gap-2 rounded-md text-sm"
    >
      {label}
      <span className="border-mov group-aria-checked:bg-mov duration-fast flex h-7 w-12 items-center rounded-full border-2 px-1 transition">
        <span className="bg-mov group-aria-checked:bg-alb duration-fast size-4 rounded-full transition group-aria-checked:translate-x-5" />
      </span>
    </button>
  );
}
