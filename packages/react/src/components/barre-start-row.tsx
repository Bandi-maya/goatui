"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreStartRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes until the class starts. Zero or below once it has started. Supplied by the parent. */
  minutesToStart: number;
  /** Minutes after the start that the door stays open. */
  doorMinutes: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A class start row. A line for the clock in words (Starts in 12 min, Starts now, Started 5 min ago) and a second line for the door (Door open for 5 more min, Door closed). The frame is plain before the start, warning while the door is open after it, and destructive once closed. Times are props from the parent, nothing is advised. */
const BarreStartRow = React.forwardRef<HTMLDivElement, BarreStartRowProps>(({ minutesToStart, doorMinutes, className, ...props }, ref) => {
  const gone = -minutesToStart;
  const started = minutesToStart <= 0;
  const left = doorMinutes - gone;
  const closed = started && left < 0;
  const clock = minutesToStart > 0 ? `Starts in ${minutesToStart} min` : gone === 0 ? "Starts now" : `Started ${gone} min ago`;
  const door = !started ? `Door open until ${doorMinutes} min after the start` : closed ? "Door closed" : `Door open for ${left} more min`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[closed ? "destructive" : started ? "warning" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{clock}</p>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{closed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : started ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{door}</p>
    </div>
  );
});
BarreStartRow.displayName = "BarreStartRow";

export { BarreStartRow };
