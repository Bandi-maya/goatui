"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface MedicalHistoryUpdatedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  detail?: string;
  note?: string;
  updated?: boolean;
}

/** Medical history updated row: when the patient last updated their history form (status only). */
export const MedicalHistoryUpdatedRow = React.forwardRef<HTMLDivElement, MedicalHistoryUpdatedRowProps>(function MedicalHistoryUpdatedRow(
  { className, detail = "Medical history form", note = "Last updated 2 Nov 2026", updated = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{detail}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", updated ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{updated ? "Updated" : "Due"}</span>
    </div>
  );
});
