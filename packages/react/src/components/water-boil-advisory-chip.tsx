"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface WaterBoilAdvisoryChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  area?: string;
  lifted?: boolean;
}

/** Water boil advisory chip: boil water before drinking in an area, or the advisory lifted. */
export const WaterBoilAdvisoryChip = React.forwardRef<HTMLSpanElement, WaterBoilAdvisoryChipProps>(function WaterBoilAdvisoryChip(
  { className, area = "Cedar Flats and Pine Ridge", lifted = false, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", lifted ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning", className)} {...props}>
      <span className="font-semibold">{lifted ? "Boil advisory lifted" : "Boil water before drinking"}</span>
      <span className="break-words opacity-80">{area}</span>
    </span>
  );
});
