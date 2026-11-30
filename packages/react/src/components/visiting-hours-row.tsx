"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VisitWindow {
  /** Window name, for example Afternoon. */
  label: string;
  /** Start time text. */
  from: string;
  /** End time text. */
  to: string;
}

export interface VisitingHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Ward name. */
  ward: string;
  /** Visiting windows in order. */
  windows: VisitWindow[];
  /** Index of the window that is open now, or null when closed. Supplied by the parent. */
  openIndex: number | null;
  /** When visiting next opens, shown while closed. */
  nextOpens?: string;
}

/** A visiting hours row. The ward, each window with its times, the open window drawn solid, and a state in words (Open now until 4:00 pm, Closed now, next opens 6:00 pm). The parent says which window is open. */
const VisitingHoursRow = React.forwardRef<HTMLDivElement, VisitingHoursRowProps>(({ ward, windows, openIndex, nextOpens, className, ...props }, ref) => {
  const open = openIndex !== null ? windows[openIndex] : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", open ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{ward}</p>
        <p role="status" className={cn("inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", open ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>{open ? `Open now until ${open.to}` : nextOpens ? `Closed now, next opens ${nextOpens}` : "Closed now"}</p>
      </div>
      <ul className="mt-2 space-y-1">
        {windows.map((w, i) => (
          <li key={w.label} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs", i === openIndex ? "border-foreground bg-muted font-semibold" : "border-border")}>
            <span className="text-foreground">{w.label}</span>
            <span className="tabular-nums text-foreground">{w.from} to {w.to}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
VisitingHoursRow.displayName = "VisitingHoursRow";

export { VisitingHoursRow };
