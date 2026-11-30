"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface NominatedPharmacyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  pharmacy?: string;
  note?: string;
  active?: boolean;
}

/** Nominated pharmacy row: the pharmacy the prescriptions are sent to. */
export const NominatedPharmacyRow = React.forwardRef<HTMLDivElement, NominatedPharmacyRowProps>(function NominatedPharmacyRow(
  { className, pharmacy = "Greenfield Pharmacy, High Street", note = "Set up on 2 Oct 2026", active = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{pharmacy}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", active ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{active ? "Active" : "Not set"}</span>
    </div>
  );
});
