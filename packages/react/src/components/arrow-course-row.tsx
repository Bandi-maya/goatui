"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowCourseSession {
  /** Session as written, for example Week 1, stance and grip. */
  label: string;
}

export interface ArrowCourseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Course as written, for example Beginner course, 4 weeks. */
  course: string;
  /** Start date as written. */
  startsOn: string;
  /** Places on the course. */
  places: number;
  /** Places taken. */
  taken: number;
  /** Price of the course. */
  price: number;
  /** Currency symbol. */
  currency?: string;
  /** Sessions in order. */
  sessions: ArrowCourseSession[];
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A beginner course row. The course, start date and price, one dot for each place (taken dots filled), the places left in words (3 places left, Full), and a Show sessions button with aria-expanded that opens the numbered session list. Places and sessions are props, nothing is booked. */
const ArrowCourseRow = React.forwardRef<HTMLDivElement, ArrowCourseRowProps>(({ course, startsOn, places, taken, price, currency = "$", sessions, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const left = Math.max(0, places - taken);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", left === 0 ? "border-dashed border-border" : "border-border", className)} {...props}>
      <div className="flex items-start justify-between gap-2"><p className="text-sm font-semibold text-foreground">{course}</p><p className="text-sm font-semibold text-foreground">{money(price, currency)}</p></div>
      <p className="text-xs text-muted-foreground">Starts {startsOn}</p>
      <div aria-hidden className="mt-2 flex flex-wrap gap-1">{Array.from({ length: places }, (_, i) => <span key={i} className={cn("block h-3 w-3 rounded-full border-2 border-foreground", i < taken ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{left === 0 ? "Full" : `${plural(left, "place")} left`}</p>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-2 min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{open ? "Hide sessions" : `Show ${plural(sessions.length, "session")}`}</button>
      {open && <ol className="mt-2 flex flex-col gap-0.5 text-xs text-foreground">{sessions.map((s, i) => <li key={i}><span className="font-semibold">{i + 1}.</span> {s.label}</li>)}</ol>}
    </div>
  );
});
ArrowCourseRow.displayName = "ArrowCourseRow";

export { ArrowCourseRow };
