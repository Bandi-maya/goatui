"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RunStage = "done" | "now" | "next" | "later";

export interface RunOfDayRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "title"> {
  /** Start time text. */
  time: string;
  /** What happens. */
  event: string;
  /** Who runs it. */
  owner: string;
  /** Length text, for example 30 min. */
  length: string;
  stage: RunStage;
  /** Last row in the list, drops the connector line. */
  last?: boolean;
}

const W: Record<RunStage, string> = { done: "Done", now: "Happening now", next: "Up next", later: "Later" };

/** A run of day timeline row, for use inside a list. The time, the event, who runs it and how long, a stage in words (Done, Happening now, Up next, Later), and a marker on a connecting line: tick, filled dot, ring or dashed ring. */
const RunOfDayRow = React.forwardRef<HTMLLIElement, RunOfDayRowProps>(({ time, event, owner, length, stage, last, className, ...props }, ref) => (
  <li ref={ref} aria-current={stage === "now" ? "step" : undefined} className={cn("relative flex gap-3 pb-3", className)} {...props}>
    {!last && <span aria-hidden className="absolute bottom-0 left-[15px] top-8 w-0.5 bg-border" />}
    <span aria-hidden className={cn("z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-foreground", stage === "done" && "bg-foreground text-background", stage === "now" && "bg-card ring-2 ring-ring ring-offset-2", stage === "later" && "border-dashed border-border bg-card")}>
      {stage === "done" ? <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : stage === "now" ? <span className="h-3 w-3 rounded-full bg-foreground" /> : null}
    </span>
    <div className={cn("min-w-0 flex-1 rounded-md border px-3 py-2", stage === "now" ? "border-2 border-foreground bg-card" : "border-border bg-card", stage === "done" && "text-muted-foreground")}>
      <div className="flex items-baseline justify-between gap-2">
        <p className={cn("break-words text-sm font-semibold", stage === "done" ? "text-muted-foreground line-through" : "text-foreground")}>{event}</p>
        <p className="whitespace-nowrap text-xs font-semibold tabular-nums text-foreground">{time}</p>
      </div>
      <p className="text-xs text-muted-foreground">{owner}, {length}</p>
      <p className="mt-0.5 text-xs font-semibold text-foreground">{W[stage]}</p>
    </div>
  </li>
));
RunOfDayRow.displayName = "RunOfDayRow";

export { RunOfDayRow };
