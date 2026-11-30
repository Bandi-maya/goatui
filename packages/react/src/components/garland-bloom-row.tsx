"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandBloomRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days from now to the event. */
  daysToEvent: number;
  /** Days from now until the flowers reach full bloom. */
  daysToBloom: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A bloom timing row. A day line with a ring at full bloom and a solid mark at the event, and the gap in words (Full bloom in 3 days, event in 4 days, 1 day early, or on the day, or 2 days late). The frame turns to the warning token when the bloom is late. Days are props from the grower estimate, nothing is advised. */
const GarlandBloomRow = React.forwardRef<HTMLDivElement, GarlandBloomRowProps>(({ daysToEvent, daysToBloom, className, ...props }, ref) => {
  const d = daysToEvent - daysToBloom;
  const span = Math.max(daysToEvent, daysToBloom, 1);
  const at = (v: number) => `${(v / span) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative mx-1 h-6 w-auto"><span className="absolute top-2.5 h-0.5 w-full bg-foreground" /><span className="absolute top-0.5 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-foreground bg-card" style={{ left: at(daysToBloom) }} /><span className="absolute top-1 h-4 w-4 -translate-x-1/2 rounded-md border-2 border-foreground bg-foreground" style={{ left: at(daysToEvent) }} /></div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>Now</span><span>Ring: bloom, solid: event</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Full bloom in ${plural(daysToBloom, "day")}, event in ${plural(daysToEvent, "day")}, ${d === 0 ? "on the day" : `${plural(Math.abs(d), "day")} ${d > 0 ? "early" : "late"}`}`}</p>
    </div>
  );
});
GarlandBloomRow.displayName = "GarlandBloomRow";

export { GarlandBloomRow };
