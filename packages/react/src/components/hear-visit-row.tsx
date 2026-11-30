"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HearVisitState = "done" | "next" | "later";

export interface HearVisit {
  id: string;
  /** Visit name, for example First adjustment. */
  label: string;
  /** Date as written. */
  date: string;
  /** Done, next or later, set by the parent. */
  state: HearVisitState;
}

export interface HearVisitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Adjustment visits in order. */
  visits: HearVisit[];
  /** Called with the visit id when Reschedule is pressed on the next visit. */
  onReschedule?: (id: string) => void;
}

const VISIT_WORD: Record<HearVisitState, string> = { done: "Done", next: "Next", later: "Later" };

/** An adjustment visit row. Fitting and follow up visits as a vertical line of marks (a tick for Done, a filled dot for Next, an empty ring for Later) with the date, and a Reschedule button on the next visit. A line says which visit is next. States and dates are props. */
const HearVisitRow = React.forwardRef<HTMLDivElement, HearVisitRowProps>(({ visits, onReschedule, className, ...props }, ref) => {
  const ni = visits.findIndex((v) => v.state === "next");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-label="Adjustment visits" className="flex flex-col gap-3">
        {visits.map((v) => (
          <li key={v.id} className="flex items-center gap-3">
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2", v.state === "done" ? "border-foreground bg-foreground text-background" : v.state === "next" ? "border-primary bg-primary" : "border-border bg-card")}>{v.state === "done" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 flex-1"><span className="block break-words text-sm font-semibold text-foreground">{v.label}</span><span className="block text-xs text-muted-foreground">{v.date}, {VISIT_WORD[v.state]}</span></span>
            {v.state === "next" && onReschedule && <button type="button" onClick={() => onReschedule(v.id)} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Reschedule</button>}
          </li>
        ))}
      </ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ni >= 0 ? `Visit ${ni + 1} of ${visits.length} is next, ${visits[ni].date}` : `All ${visits.length} visits done`}</p>
    </div>
  );
});
HearVisitRow.displayName = "HearVisitRow";

export { HearVisitRow };
