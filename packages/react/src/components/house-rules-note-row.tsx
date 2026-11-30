"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HouseRulesNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rule?: string;
  note?: string;
  agreed?: boolean;
}

/** House rules note row: one house rule with its wording and whether everyone has agreed to it. */
export const HouseRulesNoteRow = React.forwardRef<HTMLDivElement, HouseRulesNoteRowProps>(function HouseRulesNoteRow(
  { className, rule = "Quiet after 10:30 PM", note = "Agreed at the October house meeting", agreed = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rule}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", agreed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{agreed ? "Agreed" : "Proposed"}</span>
    </div>
  );
});
