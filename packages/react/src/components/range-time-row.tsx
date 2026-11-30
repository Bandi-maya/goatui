"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bay as written, for example Bay 7. */
  bay: string;
  /** Minutes left in the session, from the parent. */
  minutesLeft: number;
  /** Minutes in the whole session. */
  sessionMinutes: number;
  /** Minutes left at or below which the state is a warning. Defaults to 10. */
  warnAtMinutes?: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A bay time left row. The bay, the minutes left in large type, a bar of the time left against the session, and a state in words (42 min left, Last 10 min, Time is up) with a frame from the plain, warning and destructive tokens. The parent keeps the clock. */
const RangeTimeRow = React.forwardRef<HTMLDivElement, RangeTimeRowProps>(({ bay, minutesLeft, sessionMinutes, warnAtMinutes = 10, className, ...props }, ref) => {
  const tone = minutesLeft <= 0 ? "destructive" : minutesLeft <= warnAtMinutes ? "warning" : "plain";
  const word = minutesLeft <= 0 ? "Time is up" : minutesLeft <= warnAtMinutes ? `Last ${minutesLeft} min` : `${minutesLeft} min left`;
  const pct = Math.min(100, Math.max(0, (minutesLeft / Math.max(1, sessionMinutes)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{bay}</p><p className="text-xs text-muted-foreground">{sessionMinutes} min session</p></div>
      <p className="mt-1 text-2xl font-semibold text-foreground">{Math.max(0, minutesLeft)} min</p>
      <div aria-hidden className="mt-1 h-2 w-full overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground transition-all duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{word}</p>
    </div>
  );
});
RangeTimeRow.displayName = "RangeTimeRow";

export { RangeTimeRow };
