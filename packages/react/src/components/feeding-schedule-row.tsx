"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FeedingScheduleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hive name or number. */
  hive: string;
  /** What is fed, for example 1:1 sugar syrup. */
  feed: string;
  /** Amount text, for example 2 litres. */
  amount: string;
  /** Days until the feed is due. Zero is today, negative is late. Supplied by the parent. */
  daysUntil: number;
  /** Controlled fed state. */
  fed?: boolean;
  /** Initial fed state when uncontrolled. */
  defaultFed?: boolean;
  /** Called when the fed state changes. */
  onFedChange?: (fed: boolean) => void;
}

/** A feeding schedule row. Hive, feed and amount, a due state in words (Fed, Due today, Late by 2 days, In 3 days) with a frame from the success, warning and plain tokens, and a Mark as fed toggle. Controlled or uncontrolled. */
const FeedingScheduleRow = React.forwardRef<HTMLDivElement, FeedingScheduleRowProps>(({ hive, feed, amount, daysUntil, fed, defaultFed = false, onFedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultFed);
  const done = fed ?? inner;
  const flip = () => { const n = !done; if (fed === undefined) setInner(n); onFedChange?.(n); };
  const late = !done && daysUntil < 0, today = !done && daysUntil === 0;
  const word = done ? "Fed" : late ? `Late by ${-daysUntil} ${-daysUntil === 1 ? "day" : "days"}` : today ? "Due today" : `In ${daysUntil} ${daysUntil === 1 ? "day" : "days"}`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", done ? "border-success" : late || today ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{hive}</p><p className="text-xs text-muted-foreground">{feed}, {amount}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{done && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p></div>
      <button type="button" aria-pressed={done} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{done ? "Fed, undo" : "Mark as fed"}</button>
    </div>
  );
});
FeedingScheduleRow.displayName = "FeedingScheduleRow";

export { FeedingScheduleRow };
