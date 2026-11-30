"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarAttempt {
  id: string;
  /** Date as written. */
  date: string;
  /** Score in percent. */
  score: number;
}

export interface HangarWrittenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Written test attempts, oldest first. */
  attempts: HangarAttempt[];
  /** Pass mark in percent, from the test provider. */
  passMark: number;
}

/** A written test row. The attempts as lines with the date, the score and a bar with a tick at the pass mark, each saying At or above the pass mark or Below it in words with a tick or a cross. A line gives the best score against the pass mark (Best 82 percent, pass mark 70). Scores and the pass mark are props. */
const HangarWrittenRow = React.forwardRef<HTMLDivElement, HangarWrittenRowProps>(({ attempts, passMark, className, ...props }, ref) => {
  const best = attempts.reduce((a, t) => Math.max(a, t.score), 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {attempts.map((t, i) => { const ok = t.score >= passMark; return (
          <li key={t.id}>
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="font-semibold">Attempt {i + 1}, {t.date}</span><span className="inline-flex items-center gap-1 font-semibold">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{t.score} percent, {ok ? "At or above the pass mark" : "Below the pass mark"}</span></div>
            <div aria-hidden className="relative mt-1 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${Math.min(100, t.score)}%` }} /><span className="absolute -top-1 h-4 border-l-2 border-primary" style={{ left: `${Math.min(100, passMark)}%` }} /></div>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{attempts.length === 0 ? "No attempts yet" : `Best ${best} percent, pass mark ${passMark}`}</p>
    </div>
  );
});
HangarWrittenRow.displayName = "HangarWrittenRow";

export { HangarWrittenRow };
