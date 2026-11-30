"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LessonAssignmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** What to practise. */
  task: string;
  /** Who set it. */
  setBy: string;
  /** Due text. */
  due: string;
  /** Clean runs needed. */
  target: number;
  /** Clean runs so far. */
  runs?: number;
  defaultRuns?: number;
  onRunsChange?: (runs: number) => void;
}

/** A lesson assignment row. The task, who set it and when it is due, and a counter of clean runs with minus and plus buttons. A segment per run fills in, and the row says Done once the target is reached. */
const LessonAssignmentRow = React.forwardRef<HTMLDivElement, LessonAssignmentRowProps>(({ task, setBy, due, target, runs, defaultRuns = 0, onRunsChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultRuns);
  const v = runs ?? inner;
  const set = (n: number) => { const c = Math.min(target, Math.max(0, n)); if (runs === undefined) setInner(c); onRunsChange?.(c); };
  const done = v >= target;
  const btn = "flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-2 rounded-md border-2 bg-card p-3", done ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-semibold text-foreground", done && "line-through")}>{task}</p>
        <p className="text-xs text-muted-foreground">Set by {setBy}, due {due}</p>
        <ol className="mt-1.5 flex gap-1" aria-label="Clean runs">{Array.from({ length: target }, (_, i) => <li key={i} className={cn("h-2.5 flex-1 rounded-sm border-2 border-foreground", i < v && "bg-foreground")} />)}</ol>
        <p role="status" className="mt-1 text-xs font-semibold tabular-nums text-foreground">{done ? "Done" : `${v} of ${target} clean runs`}</p>
      </div>
      <button type="button" aria-label="One fewer clean run" disabled={v <= 0} onClick={() => set(v - 1)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
      <button type="button" aria-label="One more clean run" disabled={done} onClick={() => set(v + 1)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
    </div>
  );
});
LessonAssignmentRow.displayName = "LessonAssignmentRow";

export { LessonAssignmentRow };
