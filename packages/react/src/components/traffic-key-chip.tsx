"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TrafficLevel = "clear" | "moderate" | "heavy" | "stopped";

export interface TrafficKeyChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  level: TrafficLevel;
  /** Extra text such as +6 min. */
  detail?: string;
}

const BARS: Record<TrafficLevel, number> = { clear: 1, moderate: 2, heavy: 3, stopped: 4 };
const WORD: Record<TrafficLevel, string> = { clear: "Clear", moderate: "Moderate", heavy: "Heavy", stopped: "Stopped" };

/** A traffic level legend chip. Four small bars filled up to the level, with a different line pattern per level (solid, dashed, dotted, hatched borders), and the word. Meaning never depends on colour. */
const TrafficKeyChip = React.forwardRef<HTMLSpanElement, TrafficKeyChipProps>(({ level, detail, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-8 items-center gap-2 rounded-md border-2 border-foreground px-2 text-xs font-semibold text-foreground", className)} {...props}>
    <span aria-hidden className="flex items-end gap-0.5">{[1, 2, 3, 4].map((i) => <span key={i} className={cn("w-1.5 rounded-sm border border-foreground", i <= BARS[level] && "bg-foreground", i === 1 ? "h-2" : i === 2 ? "h-3" : i === 3 ? "h-4" : "h-5", i > BARS[level] && "border-dashed")} />)}</span>
    <span>{WORD[level]} traffic{detail ? `, ${detail}` : ""}</span>
  </span>
));
TrafficKeyChip.displayName = "TrafficKeyChip";

export { TrafficKeyChip };
