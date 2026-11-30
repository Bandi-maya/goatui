"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TipVanTrailerRuleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rule?: string;
  note?: string;
  permitNeeded?: boolean;
}

/** Tip van trailer rule row: the rule for vans and trailers and whether a permit is needed. */
export const TipVanTrailerRuleRow = React.forwardRef<HTMLDivElement, TipVanTrailerRuleRowProps>(function TipVanTrailerRuleRow(
  { className, rule = "Vans and trailers", note = "Permit shown at the gate", permitNeeded = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rule}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", permitNeeded ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{permitNeeded ? "Permit needed" : "No permit"}</span>
    </div>
  );
});
