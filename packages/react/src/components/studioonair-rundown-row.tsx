"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairRundownRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Segments in running order. */
  segments: StudioonairSegment[];
  /** Id of the segment on air. */
  live?: string;
}

export interface StudioonairSegment {
  id: string;
  /** Segment as written. */
  label: string;
  /** Minutes in the running order. */
  minutes: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A running order timeline row. One bar split into a block for each segment, sized by its minutes, the live block solid and the rest outlined, with names under it, and a line in words (Rundown 4 segments, 38 min, live Interview). Minutes are props from the desk, nothing is advised. */
const StudioonairRundownRow = React.forwardRef<HTMLDivElement, StudioonairRundownRowProps>(({ segments, live, className, ...props }, ref) => {
  const total = segments.reduce((a, s) => a + s.minutes, 0);
  const now = segments.find((s) => s.id === live);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-0.5">{segments.map((s) => (<li key={s.id} style={{ flexGrow: Math.max(s.minutes, 1) }} className="min-w-0 basis-0"><div className={cn("flex h-6 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", s.id === live ? "bg-foreground text-card" : "text-foreground")}>{s.minutes}</div><p className="mt-1 text-center text-xs font-semibold text-foreground">{s.label}</p></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Rundown ${plural(segments.length, "segment")}, ${total} min${now ? `, live ${now.label}` : ", none live"}`}</p>
    </div>
  );
});
StudioonairRundownRow.displayName = "StudioonairRundownRow";

export { StudioonairRundownRow };
