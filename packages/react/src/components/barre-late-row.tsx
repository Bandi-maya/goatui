"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreLateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cancellations received for the class. */
  cancels: BarreCancel[];
  /** Hours of notice the studio asks for. */
  windowHours: number;
}

export interface BarreCancel {
  id: string;
  /** Name as written. */
  name: string;
  /** Hours of notice given. */
  hours: number;
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A late cancellation row. Each cancellation with the hours of notice and In time with a tick or Late with a cross in words, and a line that counts the late ones against the notice window (1 of 3 late, window 12 h). Hours are props from the desk, no fee is worked out. */
const BarreLateRow = React.forwardRef<HTMLDivElement, BarreLateRowProps>(({ cancels, windowHours, className, ...props }, ref) => {
  const late = cancels.filter((c) => c.hours < windowHours).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {cancels.map((c) => { const l = c.hours < windowHours; return (
          <li key={c.id} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card p-3", FRAME[l ? "warning" : "plain"])}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{c.name}</span><span className="block text-xs text-muted-foreground">{`${c.hours} h notice`}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{l ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{l ? "Late" : "In time"}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{`${late} of ${cancels.length} late, window ${windowHours} h`}</p>
    </div>
  );
});
BarreLateRow.displayName = "BarreLateRow";

export { BarreLateRow };
