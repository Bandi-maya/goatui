"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ConnectionLeg {
  /** Station where the change happens. */
  station: string;
  /** Time allowed to change, in minutes. */
  waitMinutes: number;
  /** Platform change note from the operator, for example Same platform. */
  note?: string;
}

export interface TrainChangesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Changes on the journey. Empty means a direct train. */
  changes: ConnectionLeg[];
  /** Wait in minutes at or under which it warns. Defaults to 5. */
  tightAt?: number;
}

/** A changes and connections row. Direct train, or the number of changes in words (1 change, 2 changes) with each station, the time allowed and a note. A change at or under tightAt gets a warning frame and Short change in words. Values are props. */
const TrainChangesRow = React.forwardRef<HTMLDivElement, TrainChangesRowProps>(({ changes, tightAt = 5, className, ...props }, ref) => {
  const tight = changes.some((c) => c.waitMinutes <= tightAt);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", tight ? "border-warning" : changes.length === 0 ? "border-success" : "border-border", className)} {...props}>
      <p role="status" className="text-sm font-semibold text-foreground">{changes.length === 0 ? "Direct, no changes" : `${changes.length} ${changes.length === 1 ? "change" : "changes"}`}</p>
      {changes.length > 0 && (
        <ol className="mt-1 flex flex-col gap-0.5">
          {changes.map((c, i) => <li key={`${c.station}-${i}`} className="text-xs"><span className="font-semibold text-foreground">{c.station}</span><span className="text-muted-foreground">, {c.waitMinutes} min to change{c.note ? `, ${c.note}` : ""}</span>{c.waitMinutes <= tightAt && <span className="font-semibold text-foreground">, Short change</span>}</li>)}
        </ol>
      )}
    </div>
  );
});
TrainChangesRow.displayName = "TrainChangesRow";

export { TrainChangesRow };
