"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskSeriesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sessions planned for the piece, in order. */
  sessions: InkdeskSession[];
  /** Sessions already done. */
  done: number;
}

export interface InkdeskSession {
  id: string;
  /** Date as written, for example 4 Dec. */
  date: string;
}

/** A session series row. One dot per session with its date under it, a tick when done, a thick ring for the next one and an empty ring for the rest, and a line in words (Session 2 of 4 done, next 18 Dec, or All 4 sessions done). Dates are props from the diary, nothing is booked. */
const InkdeskSeriesRow = React.forwardRef<HTMLDivElement, InkdeskSeriesRowProps>(({ sessions, done, className, ...props }, ref) => {
  const n = sessions.length;
  const d = Math.min(Math.max(done, 0), n);
  const next = sessions[d];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol className="flex gap-2">
        {sessions.map((s, i) => (
          <li key={s.id} className="flex flex-1 flex-col items-center gap-1">
            <span aria-hidden className={cn("flex h-6 w-6 items-center justify-center rounded-md border-2 text-foreground", i < d ? "border-foreground bg-foreground text-background" : i === d ? "border-4 border-primary" : "border-border")}>{i < d ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>
            <span className="text-xs text-muted-foreground">{s.date}</span>
          </li>))}
      </ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d >= n ? `All ${n} sessions done` : d === 0 ? `Session 1 of ${n} next, ${next.date}` : `Session ${d} of ${n} done, next ${next.date}`}</p>
    </div>
  );
});
InkdeskSeriesRow.displayName = "InkdeskSeriesRow";

export { InkdeskSeriesRow };
