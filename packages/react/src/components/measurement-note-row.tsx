"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MeasurementNoteRowProps extends Base {
  /** What was measured, for example "Shelf width". */
  what: string;
  value: string;
  /** Unit text, for example "cm". */
  unit: string;
  note?: string;
}

/** Measurement note row. Value and unit stay together. */
export const MeasurementNoteRow = React.forwardRef<HTMLDivElement, MeasurementNoteRowProps>(({ what, value, unit, note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? what}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
    <p className="m-0 shrink-0 text-base font-bold tabular-nums text-foreground">{value} <span className="text-xs font-semibold text-muted-foreground">{unit}</span></p>
  </div>
));
MeasurementNoteRow.displayName = "MeasurementNoteRow";
