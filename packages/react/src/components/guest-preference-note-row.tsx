"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GuestPreferenceNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  preference?: string;
  source?: string;
  honoured?: boolean;
}

/** Guest preference note row: a remembered stay preference and whether this stay honours it. */
export const GuestPreferenceNoteRow = React.forwardRef<HTMLDivElement, GuestPreferenceNoteRowProps>(function GuestPreferenceNoteRow(
  { className, preference = "Firm pillows and a high floor away from the lift", source = "Saved from the March stay", honoured = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{preference}</p>
        <p className="break-words text-xs text-muted-foreground">{source}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", honoured ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{honoured ? "Honoured" : "Pending"}</span>
    </div>
  );
});
