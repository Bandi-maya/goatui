"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GavelPremiumShownRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  shown?: boolean;
}

/** Gavel premium shown row: the buyer premium and whether it is shown. */
export const GavelPremiumShownRow = React.forwardRef<HTMLDivElement, GavelPremiumShownRowProps>(function GavelPremiumShownRow(
  { className, item = "Buyer premium, twenty percent", note = "Shown on the bidder sheet", shown = false, ...props }, ref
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
