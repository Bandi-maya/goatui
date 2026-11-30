"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PoolSwimCapRuleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rule?: string;
  note?: string;
  required?: boolean;
}

/** Pool swim cap rule row: the cap rule for the session and whether it is required. */
export const PoolSwimCapRuleRow = React.forwardRef<HTMLDivElement, PoolSwimCapRuleRowProps>(function PoolSwimCapRuleRow(
  { className, rule = "Swim cap rule", note = "Caps for long hair at lane swims", required = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rule}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", required ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary")}>{required ? "Required" : "Optional"}</span>
    </div>
  );
});
