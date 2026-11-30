"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BinDayRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  /** Bin or stream, for example Recycling. */
  bin: string;
  /** Collection day text, for example Thu 5 Dec. */
  day: string;
  /** Days until collection. Zero is today, one is tomorrow. */
  daysAway: number;
  /** What goes in, one line. */
  accepts?: string;
  putOut?: boolean;
  defaultPutOut?: boolean;
  onPutOutChange?: (putOut: boolean) => void;
}

/** A bin collection. The bin, the day, how far away it is in words, a line on what goes in, and a Put out checkbox. Tomorrow and today carry the words Put out tonight or Collected today so the urgency is in text. */
const BinDayRow = React.forwardRef<HTMLLIElement, BinDayRowProps>(({ bin, day, daysAway, accepts, putOut, defaultPutOut = false, onPutOutChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultPutOut), out = putOut ?? inner, soon = daysAway <= 1;
  const when = daysAway < 0 ? "Missed" : daysAway === 0 ? "Today" : daysAway === 1 ? "Tomorrow" : `In ${daysAway} days`;
  return (
    <li ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border bg-card p-3", soon && !out ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3">
        <input type="checkbox" checked={out} onChange={() => { setInner(!out); onPutOutChange?.(!out); }} className="peer sr-only" />
        <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{out && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-foreground">{bin}</span><span className="block text-xs text-muted-foreground">{accepts ?? day}</span></span>
      </label>
      <div className="shrink-0 text-right"><p className="text-sm font-semibold text-foreground">{when}</p><p className="text-xs text-muted-foreground">{out ? "Put out" : daysAway === 1 ? "Put out tonight" : daysAway === 0 ? "Collected today" : day}</p></div>
    </li>
  );
});
BinDayRow.displayName = "BinDayRow";

export { BinDayRow };
