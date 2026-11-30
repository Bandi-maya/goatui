"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ColorStage = "mixing" | "applying" | "processing" | "rinse";

export interface ColorProcessingStageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  client?: string;
  stage?: ColorStage;
  note?: string;
}

const STAGES: { key: ColorStage; label: string }[] = [
  { key: "mixing", label: "Mixing" },
  { key: "applying", label: "Applying" },
  { key: "processing", label: "Processing" },
  { key: "rinse", label: "Rinse" },
];

/** Color processing stage row: where a color service is, shown as a segmented stage bar. */
export const ColorProcessingStageRow = React.forwardRef<HTMLDivElement, ColorProcessingStageRowProps>(function ColorProcessingStageRow(
  { className, client = "Neha Joshi", stage = "processing", note = "Leave on until 4:35 PM, then wash", ...props }, ref
) {
  const idx = STAGES.findIndex((s) => s.key === stage);
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{client}</p>
        <p className="shrink-0 text-xs font-medium text-primary">{STAGES[idx]?.label}</p>
      </div>
      <div className="mt-1.5 flex gap-1" role="progressbar" aria-valuenow={idx + 1} aria-valuemin={1} aria-valuemax={STAGES.length} aria-label={`${client}: stage ${idx + 1} of ${STAGES.length}, ${STAGES[idx]?.label}`}>
        {STAGES.map((s, i) => (
          <div key={s.key} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-150 ease-out motion-reduce:transition-none", i < idx ? "bg-success" : i === idx ? "bg-primary" : "bg-muted")} />
        ))}
      </div>
      <p className="mt-1 break-words text-xs text-muted-foreground">{note}</p>
    </div>
  );
});
