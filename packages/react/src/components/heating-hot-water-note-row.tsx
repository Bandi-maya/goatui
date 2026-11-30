"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface HeatingHotWaterNoteRowProps extends Base {
  /** Heating note text. */
  heating: string;
  /** Hot water note text. */
  hotWater: string;
}

/** Heating and hot water note row. Both notes are shown as given. */
export const HeatingHotWaterNoteRow = React.forwardRef<HTMLDivElement, HeatingHotWaterNoteRowProps>(({ heating, hotWater, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Heating and hot water"}</p>
      <p className="m-0 mt-1 break-words text-sm text-foreground"><span className="font-semibold">Heating: </span>{heating}</p>
      <p className="m-0 mt-1 break-words text-sm text-foreground"><span className="font-semibold">Hot water: </span>{hotWater}</p>
    </div>
  );
});
HeatingHotWaterNoteRow.displayName = "HeatingHotWaterNoteRow";
