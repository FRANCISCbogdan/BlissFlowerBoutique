import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

interface PickerTabsProps {
  tabs: { id: string; label: string; panel: ReactNode }[];
}

const STEPS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

/** Taburi obișnuite: Tab ajunge pe cel ales, săgețile trec la următorul. */
export function PickerTabs({ tabs }: PickerTabsProps) {
  const [currentId, setCurrentId] = useState(tabs[0]?.id);
  const listRef = useRef<HTMLDivElement>(null);
  const current = tabs.find((tab) => tab.id === currentId);

  function moveWithArrows(event: KeyboardEvent) {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === currentId);
    const next = (index + step + tabs.length) % tabs.length;
    setCurrentId(tabs[next]?.id);
    listRef.current?.querySelectorAll("button")[next]?.focus();
  }

  return (
    <div className="min-w-0">
      <div
        ref={listRef}
        role="tablist"
        aria-label="Ce adaugi în buchet"
        onKeyDown={moveWithArrows}
        className="border-line grid grid-cols-3 border-b"
      >
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={id === currentId}
            aria-controls="picker-panel"
            tabIndex={id === currentId ? 0 : -1}
            onClick={() => setCurrentId(id)}
            className="aria-selected:border-accent aria-selected:text-accent active:bg-hover duration-fast h-12 cursor-pointer border-b-2 border-transparent font-semibold -outline-offset-3 transition"
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="picker-panel" aria-labelledby={`tab-${currentId}`} key={currentId}>
        {current?.panel}
      </div>
    </div>
  );
}
