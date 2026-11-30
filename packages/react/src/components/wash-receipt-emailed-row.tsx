"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WashReceiptEmailedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  receipt?: string;
  note?: string;
  emailed?: boolean;
}

/** Wash receipt emailed row: the receipt note and whether it was emailed. */
export const WashReceiptEmailedRow = React.forwardRef<HTMLDivElement, WashReceiptEmailedRowProps>(function WashReceiptEmailedRow(
  { className, receipt = "Receipt for the wash and dry", note = "Sent to the email on the card account", emailed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{receipt}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", emailed ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{emailed ? "Emailed" : "Not sent"}</span>
    </div>
  );
});
