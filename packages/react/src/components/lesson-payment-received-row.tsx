"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LessonPaymentReceivedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  note?: string;
  method?: string;
  received?: boolean;
}

/** Lesson payment received row: the payment note for a lesson and whether it is received. */
export const LessonPaymentReceivedRow = React.forwardRef<HTMLDivElement, LessonPaymentReceivedRowProps>(function LessonPaymentReceivedRow(
  { className, note = "Payment for lessons 5 to 8", method = "Paid by card to the school", received = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{note}</p>
        <p className="break-words text-xs text-muted-foreground">{method}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", received ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{received ? "Received" : "Due"}</span>
    </div>
  );
});
