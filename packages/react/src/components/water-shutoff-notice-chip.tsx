"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type WaterShutoffState = "scheduled" | "active" | "restored";

export interface WaterShutoffNoticeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  area?: string;
  window?: string;
  state?: WaterShutoffState;
}

const TONE: Record<WaterShutoffState, string> = {
  scheduled: "border-warning/40 bg-warning/10 text-warning",
  active: "border-destructive/40 bg-destructive/10 text-destructive",
  restored: "border-success/40 bg-success/10 text-success",
};
const LABEL: Record<WaterShutoffState, string> = { scheduled: "Water off", active: "Water is off", restored: "Water restored" };

/** Water shutoff notice chip: which part of the building loses water, when, and the current state. */
export const WaterShutoffNoticeChip = React.forwardRef<HTMLSpanElement, WaterShutoffNoticeChipProps>(function WaterShutoffNoticeChip(
  { className, area = "Floors 3 to 6", window = "10 AM to 12 PM", state = "scheduled", ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", TONE[state], className)} {...props}>
      <span className="font-semibold">{LABEL[state]}</span>
      <span className="break-words tabular-nums opacity-80">{area} · {window}</span>
    </span>
  );
});
