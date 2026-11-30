"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowBriefingPoint {
  id: string;
  /** Point as written by the range, for example Where the shooting line is. */
  text: string;
  /** True when the point has been covered. */
  covered: boolean;
}

export interface ArrowSafetyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Points of the briefing, from the range. */
  points: ArrowBriefingPoint[];
  /** Who gave the briefing, as written. */
  givenBy?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A safety briefing row. The range's own briefing points as a list, each with a tick and Covered or an empty box and To cover in words, and a line (3 of 5 points covered, Briefing complete). The frame turns to the success token when every point is covered. The points and who gave the briefing are props, nothing is added or advised. */
const ArrowSafetyRow = React.forwardRef<HTMLDivElement, ArrowSafetyRowProps>(({ points, givenBy, className, ...props }, ref) => {
  const done = points.filter((p) => p.covered).length;
  const all = points.length > 0 && done === points.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[all ? "success" : "plain"], className)} {...props}>
      <ul className="flex flex-col gap-1">
        {points.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-2 text-xs text-foreground">
            <span className="flex min-w-0 items-center gap-2">{p.covered ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span aria-hidden className="block h-3 w-3 shrink-0 rounded-md border-2 border-foreground" />}<span className="min-w-0">{p.text}</span></span>
            <span className="shrink-0 font-semibold">{p.covered ? "Covered" : "To cover"}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{all ? "Briefing complete" : `${done} of ${points.length} points covered`}{givenBy ? `, given by ${givenBy}` : ""}</p>
    </div>
  );
});
ArrowSafetyRow.displayName = "ArrowSafetyRow";

export { ArrowSafetyRow };
