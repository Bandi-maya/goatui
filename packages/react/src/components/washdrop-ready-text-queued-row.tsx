"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WashdropReadyTextQueuedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  queued?: boolean;
}

/** Washdrop ready text queued row: the ready text and whether it is queued. */
export const WashdropReadyTextQueuedRow = React.forwardRef<HTMLDivElement, WashdropReadyTextQueuedRowProps>(function WashdropReadyTextQueuedRow(
  { className, item = "Ready text, to the customer", note = "Queued for sending", queued = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", queued ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{queued ? "Queued" : "Not queued"}</span>
    </div>
  );
});
