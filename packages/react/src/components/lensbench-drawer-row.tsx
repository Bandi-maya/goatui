"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchDrawerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts drawers on the bench. */
  drawers: LensbenchDrawer[];
}

export interface LensbenchDrawer {
  id: string;
  /** Part as written, for example Nose pads. */
  name: string;
  /** Pieces left in the drawer. */
  left: number;
  /** Pieces at or under which the drawer counts as low. */
  lowAt: number;
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A parts drawer row. Each drawer with the pieces left and a state in words with a mark (Enough with a tick, Low with a ring and a warning frame, Empty with a cross and a destructive frame), and a line that counts them (1 empty, 1 low of 4 drawers, or All 4 drawers stocked). Counts and refill levels come from the stall, nothing is ordered. */
const LensbenchDrawerRow = React.forwardRef<HTMLDivElement, LensbenchDrawerRowProps>(({ drawers, className, ...props }, ref) => {
  const empty = drawers.filter((d) => d.left <= 0).length;
  const low = drawers.filter((d) => d.left > 0 && d.left <= d.lowAt).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {drawers.map((d) => { const k = d.left <= 0 ? "destructive" : d.left <= d.lowAt ? "warning" : "plain"; return (
          <li key={d.id} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card p-3", FRAME[k])}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{d.name}</span><span className="block text-xs text-muted-foreground">{plural(Math.max(d.left, 0), "piece")}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{k === "destructive" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : k === "warning" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{k === "destructive" ? "Empty" : k === "warning" ? "Low" : "Enough"}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{empty + low === 0 ? `All ${drawers.length} drawers stocked` : `${empty} empty, ${low} low of ${plural(drawers.length, "drawer")}`}</p>
    </div>
  );
});
LensbenchDrawerRow.displayName = "LensbenchDrawerRow";

export { LensbenchDrawerRow };
