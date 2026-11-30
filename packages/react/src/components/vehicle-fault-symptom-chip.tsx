"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VehicleFaultSymptomChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  symptom?: string;
  when?: string;
}

/** Vehicle fault symptom chip: a symptom the owner reported and when it happens. */
export const VehicleFaultSymptomChip = React.forwardRef<HTMLSpanElement, VehicleFaultSymptomChipProps>(function VehicleFaultSymptomChip(
  { className, symptom = "Grinding noise", when = "when braking", ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-2.5 py-1 text-xs text-warning", className)} {...props}>
      <span className="break-words font-semibold">{symptom}</span>
      {when ? <span className="break-words opacity-80">{when}</span> : null}
    </span>
  );
});
