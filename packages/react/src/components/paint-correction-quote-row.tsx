"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PaintCorrectionQuoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  stage?: string;
  hours?: number;
  quote?: string;
  approved?: boolean;
}

/** Paint correction quote row: the correction stage, estimated hours and the quote, with how it was approved. */
export const PaintCorrectionQuoteRow = React.forwardRef<HTMLDivElement, PaintCorrectionQuoteRowProps>(function PaintCorrectionQuoteRow(
  { className, stage = "Stage 2, two step machine polish", hours = 6, quote = "$320", approved = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{stage}</p>
        <p className="text-xs tabular-nums text-muted-foreground">About {hours} hours</p>
        <p className="text-xs tabular-nums text-foreground">Quote {quote}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", approved ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{approved ? "Approved" : "Awaiting OK"}</span>
    </div>
  );
});
