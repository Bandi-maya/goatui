"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface MedicationHandoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  medicine?: string;
  label?: string;
  handedOver?: boolean;
}

/** Medication handover row: a medicine handed to the owner as written on its label, and whether the handover is done. No dosing is generated. */
export const MedicationHandoverRow = React.forwardRef<HTMLDivElement, MedicationHandoverRowProps>(function MedicationHandoverRow(
  { className, medicine = "Pain relief tablets, 5 day pack", label = "Label as written by the vet", handedOver = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{medicine}</p>
        <p className="break-words text-xs text-muted-foreground">{label}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", handedOver ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{handedOver ? "Handed over" : "Pending"}</span>
    </div>
  );
});
