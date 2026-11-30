"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HotboxHotBoxPreheatedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  preheated?: boolean;
}

/** Hotbox hot box preheated row: the hot box and whether it is preheated. */
export const HotboxHotBoxPreheatedRow = React.forwardRef<HTMLDivElement, HotboxHotBoxPreheatedRowProps>(function HotboxHotBoxPreheatedRow(
  { className, item = "Hot box, insulated cabinet", note = "Preheated before loading", preheated = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", preheated ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{preheated ? "Preheated" : "Not preheated"}</span>
    </div>
  );
});
