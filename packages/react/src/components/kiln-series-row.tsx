"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type KilnSessionState = "done" | "missed" | "today" | "next";

export interface KilnSession {
  id: string;
  /** Session as written, for example Week 3, centring. */
  label: string;
  /** Done, missed, today or next. */
  state: KilnSessionState;
}

export interface KilnSeriesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Series as written, for example Wheel throwing, 6 weeks. */
  series: string;
  /** Sessions in order. */
  sessions: KilnSession[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const WORD: Record<KilnSessionState, string> = { done: "Done", missed: "Missed", today: "Today", next: "To come" };

/** A class series row. The series name, one numbered line for each session with a mark and the state in words (Done, Missed, Today, To come), today's line in a heavy outline, and a count (3 of 6 sessions done, 1 missed). Sessions are props, nothing is booked or marked. */
const KilnSeriesRow = React.forwardRef<HTMLDivElement, KilnSeriesRowProps>(({ series, sessions, className, ...props }, ref) => {
  const done = sessions.filter((s) => s.state === "done").length;
  const missed = sessions.filter((s) => s.state === "missed").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{series}</p>
      <ol className="mt-2 flex flex-col gap-1">
        {sessions.map((s, i) => (
          <li key={s.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", s.state === "today" ? "border-primary" : s.state === "next" ? "border-dashed border-border" : "border-border")}>
            <span className="min-w-0"><span className="font-semibold">{i + 1}.</span> {s.label}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold">{s.state === "done" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : s.state === "missed" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{WORD[s.state]}</span>
          </li>
        ))}
      </ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{done} of {plural(sessions.length, "session")} done{missed ? `, ${missed} missed` : ""}</p>
    </div>
  );
});
KilnSeriesRow.displayName = "KilnSeriesRow";

export { KilnSeriesRow };
