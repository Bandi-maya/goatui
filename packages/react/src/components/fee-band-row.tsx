"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FeeBandRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  band?: string;
  fee?: string;
  nhs?: boolean;
}

/** Fee band row: NHS or private band for an item with its fee. */
export const FeeBandRow = React.forwardRef<HTMLDivElement, FeeBandRowProps>(function FeeBandRow(
  { className, band = "NHS Band 1", fee = "£26.80 for a check-up", nhs = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{band}</p>
        <p className="break-words text-xs text-muted-foreground">{fee}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", nhs ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary")}>{nhs ? "NHS" : "Private"}</span>
    </div>
  );
});
