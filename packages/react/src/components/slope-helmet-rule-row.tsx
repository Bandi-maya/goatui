"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SlopeHelmetRuleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rule?: string;
  note?: string;
  required?: boolean;
}

/** Slope helmet rule row: the helmet rule on the slopes and whether it is required. */
export const SlopeHelmetRuleRow = React.forwardRef<HTMLDivElement, SlopeHelmetRuleRowProps>(function SlopeHelmetRuleRow(
  { className, rule = "Helmet rule", note = "Set by the resort for junior classes", required = false, ...props }, ref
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
