"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type OpticAdjustState = "queued" | "working" | "done";

export interface OpticAdjustJob {
  id: string;
  /** Job, for example Nose pads. */
  job: string;
  /** State set by the shop. */
  state: OpticAdjustState;
  /** Time note, for example Ready in 20 min. */
  note?: string;
}

export interface OpticAdjustRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Glasses as written, for example Harbour 52, black. */
  glasses: string;
  /** Repair and adjustment jobs. */
  jobs: OpticAdjustJob[];
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const ADJ: Record<OpticAdjustState, string> = { queued: "Queued", working: "Working on it", done: "Done" };

/** A repair and adjustment row. The glasses and a line per job (nose pads, arms, screw, straighten) with the state in words (Queued, Working on it, Done) and a mark: empty ring, filled dot or tick. The frame turns to the success token when every job is done. States are set by the shop. */
const OpticAdjustRow = React.forwardRef<HTMLDivElement, OpticAdjustRowProps>(({ glasses, jobs, className, ...props }, ref) => {
  const n = jobs.filter((j) => j.state === "done").length;
  const all = jobs.length > 0 && n === jobs.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[all ? "success" : "plain"], className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{glasses}</p>
      <ul className="mt-2 flex flex-col gap-2">
        {jobs.map((j) => (
          <li key={j.id} className="flex items-center gap-3">
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2", j.state === "done" ? "border-foreground bg-foreground text-background" : j.state === "working" ? "border-primary bg-primary" : "border-border bg-card")}>{j.state === "done" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 flex-1 text-sm text-foreground">{j.job}<span className="block text-xs text-muted-foreground">{ADJ[j.state]}{j.note ? `, ${j.note}` : ""}</span></span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{all ? "All jobs done" : `${n} of ${jobs.length} jobs done`}</p>
    </div>
  );
});
OpticAdjustRow.displayName = "OpticAdjustRow";

export { OpticAdjustRow };
