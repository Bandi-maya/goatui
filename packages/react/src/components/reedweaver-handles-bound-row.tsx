"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ReedweaverHandlesBoundRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  bound?: boolean;
}

/** Reedweaver handles bound row: the handles and whether it is bound. */
export const ReedweaverHandlesBoundRow = React.forwardRef<HTMLDivElement, ReedweaverHandlesBoundRowProps>(function ReedweaverHandlesBoundRow(
  { className, item = "Handles, cane hoop", note = "Wrapped with fine cane", bound = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", bound ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{bound ? "Bound" : "Not bound"}</span>
    </div>
  );
});
