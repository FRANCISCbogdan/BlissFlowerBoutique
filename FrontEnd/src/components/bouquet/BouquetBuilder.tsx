"use client";

import { useState } from "react";
import { createBouquet } from "@/components/vase/engine/motion";
import { fillExample } from "@/lib/bouquet/example";
import { availableWrap, estimatePrice, hasMinimumFlowers, totalStems } from "@/lib/bouquet/rules";
import type { BouquetItem, Wrap } from "@/lib/types/bouquet";
import { BouquetStats } from "./BouquetStats";
import { PickerTabs } from "./PickerTabs";
import { RequestConfirmation } from "./RequestConfirmation";
import { RequestSection } from "./RequestSection";
import { StemPicker } from "./StemPicker";
import { useBouquet } from "./useBouquet";
import { VaseActions } from "./VaseActions";
import { VaseStage } from "./VaseStage";
import { WrapPicker } from "./WrapPicker";

interface BouquetBuilderProps {
  items: BouquetItem[];
  wraps: Wrap[];
}

/** Leagă părțile: ține compoziția și o dă vazei, alegerilor și rezumatului. */
export function BouquetBuilder({ items, wraps }: BouquetBuilderProps) {
  const { counts, wrapId, ...builder } = useBouquet(items);
  const [note, setNote] = useState("");
  const [isSent, setIsSent] = useState(false);
  // Unde stă fiecare floare. O schimbă doar motorul vazei, fără să redeseneze React.
  const [bouquet] = useState(createBouquet);

  const wrap = availableWrap(wraps, wrapId);
  const canWrap = wrap !== undefined && hasMinimumFlowers(counts, items);
  // Dacă între timp s-a terminat stocul, buchetul se întoarce singur în vază.
  const isWrapped = builder.isWrapped && canWrap;
  const total = totalStems(counts);
  const price = estimatePrice(counts, items, wrap);
  const order = { items, counts, wrap, note, price };
  const vase = { items, counts, wrap, bouquet };

  if (isSent) {
    return (
      <RequestConfirmation
        {...order}
        stage={<VaseStage {...vase} isWrapped={wrap !== undefined} />}
        onEdit={() => setIsSent(false)}
      />
    );
  }

  const stemPicker = (kind: BouquetItem["kind"]) => (
    <StemPicker
      items={items.filter((item) => item.kind === kind)}
      counts={counts}
      isLocked={isWrapped}
      onAdd={builder.add}
      onRemove={builder.remove}
    />
  );
  const tabs = [
    { id: "flori", label: "Flori", panel: stemPicker("floare") },
    { id: "verdeata", label: "Verdeață", panel: stemPicker("verdeata") },
    {
      id: "ambalaj",
      label: "Ambalaj",
      panel: <WrapPicker wraps={wraps} selectedId={wrap?.id} onChoose={builder.chooseWrap} />,
    },
  ];

  return (
    <div className="md:px-gutter landscape:px-gutter max-w-shop mx-auto grid w-full md:grid-cols-2 md:grid-rows-[auto_auto_auto_1fr] md:gap-x-8 landscape:grid-cols-2 landscape:grid-rows-[auto_auto_auto_1fr] landscape:gap-x-8">
      <BouquetStats total={total} price={price} />
      {/* Pe telefon, vaza stă lipită sus doar cât alegi florile, nu și peste formular.
          Pe ecran lat, contents scoate cadrul, iar vaza ocupă toată coloana din stânga. */}
      <div className="min-w-0 md:contents landscape:contents">
        <div className="sticky top-0 z-10 min-w-0 md:top-2 md:col-start-1 md:row-span-4 md:row-start-1 md:self-start landscape:top-2 landscape:col-start-1 landscape:row-span-4 landscape:row-start-1 landscape:self-start">
          <VaseStage {...vase} isWrapped={isWrapped} onRemove={builder.remove} />
        </div>
        <PickerTabs tabs={tabs} />
        <VaseActions
          isWrapped={isWrapped}
          canWrap={canWrap}
          hasWrap={wrap !== undefined}
          canAddExample={fillExample(counts, items) !== counts}
          isEmpty={total === 0}
          onWrap={builder.setWrapped}
          onExample={builder.putExample}
          onEmpty={builder.empty}
        />
      </div>
      <RequestSection {...order} onNoteChange={setNote} onSubmit={() => setIsSent(true)} />
    </div>
  );
}
