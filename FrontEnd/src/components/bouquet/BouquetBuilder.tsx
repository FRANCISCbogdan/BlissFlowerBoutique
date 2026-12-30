"use client";

import { domAnimation, LazyMotion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { arrangeBouquet, listStems } from "@/lib/bouquet/arrange";
import { availableWrap, estimatePrice, totalStems } from "@/lib/bouquet/rules";
import type { BouquetItem, Wrap } from "@/lib/types/bouquet";
import { BouquetStage } from "./BouquetStage";
import { BouquetStats } from "./BouquetStats";
import { PickerTabs } from "./PickerTabs";
import { RequestConfirmation } from "./RequestConfirmation";
import { RequestSection } from "./RequestSection";
import { StemPicker } from "./StemPicker";
import { useBouquet, type StemOrigin } from "./useBouquet";
import { WrapPicker } from "./WrapPicker";

interface BouquetBuilderProps {
  items: BouquetItem[];
  wraps: Wrap[];
}

/** Leagă părțile: ține compoziția și o dă scenei, alegerilor și rezumatului. */
export function BouquetBuilder({ items, wraps }: BouquetBuilderProps) {
  const { counts, wrapId, origins, add, remove, chooseWrap } = useBouquet(items);
  const [note, setNote] = useState("");
  const [isSent, setIsSent] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const wrap = availableWrap(wraps, wrapId);
  const arrangement = useMemo(() => arrangeBouquet(listStems(counts, items)), [counts, items]);
  const total = totalStems(counts);
  const price = estimatePrice(counts, items, wrap);

  const addFrom = (item: BouquetItem, photo: HTMLElement | null) =>
    add(item, originOf(photo, stageRef.current));
  const stemPicker = (kind: BouquetItem["kind"]) => (
    <StemPicker
      items={items.filter((item) => item.kind === kind)}
      counts={counts}
      onAdd={addFrom}
      onRemove={remove}
    />
  );
  const stage = (
    <BouquetStage ref={stageRef} arrangement={arrangement} wrap={wrap} origins={origins} />
  );
  const order = { items, counts, wrap, note, price };

  return (
    <LazyMotion features={domAnimation} strict>
      {isSent ? (
        <RequestConfirmation {...order} stage={stage} onEdit={() => setIsSent(false)} />
      ) : (
        <>
          {/* overflow-x-clip: un fir care zboară de la margine nu lățește pagina pe telefon. */}
          <div className="md:px-gutter landscape:px-gutter max-w-shop mx-auto grid w-full overflow-x-clip md:grid-cols-2 md:grid-rows-[auto_auto_1fr] md:gap-x-8 landscape:grid-cols-2 landscape:grid-rows-[auto_auto_1fr] landscape:gap-x-8">
            <BouquetStats total={total} price={price} />
            <div className="relative z-10 min-w-0 md:sticky md:top-2 md:col-start-1 md:row-span-3 md:row-start-1 md:self-start landscape:sticky landscape:top-2 landscape:col-start-1 landscape:row-span-3 landscape:row-start-1 landscape:self-start">
              {stage}
            </div>
            <PickerTabs
              tabs={[
                { id: "flori", label: "Flori", panel: stemPicker("floare") },
                { id: "verdeata", label: "Verdeață", panel: stemPicker("verdeata") },
                {
                  id: "ambalaj",
                  label: "Ambalaj",
                  panel: <WrapPicker wraps={wraps} selectedId={wrap?.id} onChoose={chooseWrap} />,
                },
              ]}
            />
            <RequestSection {...order} onNoteChange={setNote} onSubmit={() => setIsSent(true)} />
          </div>
        </>
      )}
    </LazyMotion>
  );
}

function originOf(photo: HTMLElement | null, stage: HTMLElement | null): StemOrigin | null {
  if (!photo || !stage) return null;
  const from = photo.getBoundingClientRect();
  const to = stage.getBoundingClientRect();
  const percent = (pixels: number) => (pixels / to.width) * 100;
  return {
    x: percent(from.left + from.width / 2 - (to.left + to.width / 2)),
    y: percent(from.top + from.height / 2 - (to.top + to.height / 2)),
    width: percent(from.width),
  };
}
