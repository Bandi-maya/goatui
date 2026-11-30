"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AllergyAlertRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  table?: string;
  allergen?: string;
  severity?: "severe" | "mild";
  note?: string;
}

/** Allergy alert banner row: severe allergy warning pinned to a ticket or table. */
export const AllergyAlertRow = React.forwardRef<HTMLDivElement, AllergyAlertRowProps>(function AllergyAlertRow(
  { className, table = "Table 12", allergen = "Peanut allergy", severity = "severe", note = "Use clean pans and boards; no shared fryer.", ...props }, ref
) {
  const severe = severity === "severe";
  return (
    <div
      ref={ref}
      role="alert"
      className={cn(
        "flex w-full items-start gap-2.5 rounded-lg border px-3 py-2",
        severe ? "border-destructive/50 bg-destructive/10" : "border-warning/50 bg-warning/10",
        className
      )}
      {...props}
    >
      <svg viewBox="0 0 24 24" className={cn("mt-0.5 size-4 shrink-0", severe ? "fill-destructive" : "fill-warning")} aria-hidden="true">
        <path d="M12 2L1 21h22L12 2zm0 6l7 12H5l7-12zm-1 4v4h2v-4h-2zm0 5v2h2v-2h-2z" />
      </svg>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">
          {allergen} · {table}
          <span className={cn("ml-2 rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide", severe ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning")}>
            {severity}
          </span>
        </p>
        <p className="mt-0.5 break-words text-xs leading-relaxed text-muted-foreground">{note}</p>
      </div>
    </div>
  );
});
