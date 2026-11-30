"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TerminalWalkTimeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  walkMinutes?: number;
  minutesToBoarding?: number;
  gate?: string;
}

/** Terminal walk time chip: minutes to walk to the gate against the time left, as fine, tight or run. */
export const TerminalWalkTimeChip = React.forwardRef<HTMLSpanElement, TerminalWalkTimeChipProps>(function TerminalWalkTimeChip(
  { className, walkMinutes = 12, minutesToBoarding = 40, gate = "Gate C4", ...props }, ref
) {
  const spare = minutesToBoarding - walkMinutes;
  const verdict = spare < 0 ? "Run" : spare < 10 ? "Tight" : "Plenty of time";
  const tone = spare < 0 ? "border-destructive/40 bg-destructive/10 text-destructive" : spare < 10 ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success";
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs", tone, className)} {...props}>
      <span className="font-bold tabular-nums">{walkMinutes} min walk</span>
      <span className="break-words">{gate}</span>
      <span className="font-semibold">{verdict}</span>
    </span>
  );
});
