"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SleepChoice = "off" | "15" | "30" | "45" | "60" | "track";

export interface SleepAfterChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: SleepChoice;
  defaultValue?: SleepChoice;
  onValueChange?: (choice: SleepChoice) => void;
  /** Minutes left on a running timer, shown in words. */
  remaining?: number;
}

const OPTS: { v: SleepChoice; label: string }[] = [{ v: "off", label: "Off" }, { v: "15", label: "15 min" }, { v: "30", label: "30 min" }, { v: "45", label: "45 min" }, { v: "60", label: "1 hour" }, { v: "track", label: "End of track" }];

/** Sleep timer chips. Off, 15, 30, 45 minutes, 1 hour or end of the track, in a radio group, with a line that says what is set: Music keeps playing, or Stops in 12 min. */
const SleepAfterChips = React.forwardRef<HTMLDivElement, SleepAfterChipsProps>(({ value, defaultValue = "off", onValueChange, remaining, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), cur = value ?? inner;
  const says = cur === "off" ? "Music keeps playing." : cur === "track" ? "Stops when this track ends." : remaining !== undefined ? `Stops in ${remaining} min.` : `Stops after ${OPTS.find((o) => o.v === cur)?.label}.`;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Sleep timer" className="flex flex-wrap gap-2">{OPTS.map((o) => { const on = cur === o.v; return <button key={o.v} type="button" role="radio" aria-checked={on} onClick={() => { setInner(o.v); onValueChange?.(o.v); }} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", on ? "bg-foreground text-background" : "text-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="mr-1 inline h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{o.label}</button>; })}</div>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{says}</p>
    </div>
  );
});
SleepAfterChips.displayName = "SleepAfterChips";

export { SleepAfterChips };
