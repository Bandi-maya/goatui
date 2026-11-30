"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export type CrowdingLevel = "seats" | "standing" | "full";

export interface BusCrowdingLevelChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  level?: CrowdingLevel;
}

const LABEL: Record<CrowdingLevel, string> = { seats: "Seats available", standing: "Standing room only", full: "Very full" };
const TONE: Record<CrowdingLevel, string> = {
  seats: "border-success/40 bg-success/10 text-success",
  standing: "border-warning/40 bg-warning/10 text-warning",
  full: "border-destructive/40 bg-destructive/10 text-destructive",
};
const FILLED: Record<CrowdingLevel, number> = { seats: 1, standing: 2, full: 3 };

/** Bus crowding level chip: how full the next bus is, with three small figures. */
export const BusCrowdingLevelChip = React.forwardRef<HTMLSpanElement, BusCrowdingLevelChipProps>(function BusCrowdingLevelChip(
  { className, level = "standing", ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", TONE[level], className)} {...props}>
      <span aria-hidden="true" className="flex gap-0.5">
        {[1, 2, 3].map((n) => <span key={n} className={cn("h-2.5 w-1.5 rounded-sm bg-current", n <= FILLED[level] ? "opacity-100" : "opacity-25")} />)}
      </span>
      <span className="break-words">{LABEL[level]}</span>
    </span>
  );
});
