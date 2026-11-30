"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HutwardenWaterSourceShownRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  shown?: boolean;
}

/** Hutwarden water source shown row: the water source and whether it is shown. */
export const HutwardenWaterSourceShownRow = React.forwardRef<HTMLDivElement, HutwardenWaterSourceShownRowProps>(function HutwardenWaterSourceShownRow(
  { className, item = "Water source, spring tap", note = "Pointed out outside", shown = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", shown ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{shown ? "Shown" : "Not shown"}</span>
    </div>
  );
});
