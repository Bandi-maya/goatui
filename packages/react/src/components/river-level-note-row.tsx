"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RiverLevel = "low" | "normal" | "high";
export type RiverTrend = "rising" | "steady" | "falling";

export interface RiverLevelNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** River or section name. */
  river: string;
  /** Level band, set by the operator. */
  level: RiverLevel;
  /** Gauge reading in metres. */
  gaugeM: number;
  /** Flow in cubic metres per second. */
  flow?: number;
  /** Trend, set by the operator. */
  trend: RiverTrend;
  /** Note from the operator. */
  note?: string;
}

const LEVEL: Record<RiverLevel, { word: string; frame: string }> = {
  low: { word: "Low level", frame: "border-warning" },
  normal: { word: "Normal level", frame: "border-success" },
  high: { word: "High level", frame: "border-warning" },
};
const TREND: Record<RiverTrend, string> = { rising: "rising", steady: "steady", falling: "falling" };

/** A river level and flow note row. River, the level band in words (Low level, Normal level, High level) with a frame from the success and warning tokens, gauge, flow and trend in words, and the operator's note. Every value comes from the parent. */
const RiverLevelNoteRow = React.forwardRef<HTMLDivElement, RiverLevelNoteRowProps>(({ river, level, gaugeM, flow, trend, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", LEVEL[level].frame, className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{river}</p><p className="text-xs font-semibold text-foreground">{LEVEL[level].word}</p></div>
    <p className="text-xs text-muted-foreground">Gauge {gaugeM} m{flow !== undefined ? `, flow ${flow} m3/s` : ""}, {TREND[trend]}</p>
    {note && <p className="mt-0.5 text-xs text-foreground">{note}</p>}
  </div>
));
RiverLevelNoteRow.displayName = "RiverLevelNoteRow";

export { RiverLevelNoteRow };
