"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseRunsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Runs waiting. */
  waiting: number;
  /** Runs smoking. */
  smoking: number;
  /** Runs done. */
  done: number;
}


/** A smoking runs row. Three lines for waiting, smoking and done with a square for each run, outline, half solid and solid with a tick, and a line in words (Runs 3 waiting, 2 smoking, 4 done). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseRunsRow = React.forwardRef<HTMLDivElement, SmokehouseRunsRowProps>(({ waiting, smoking, done, className, ...props }, ref) => {
  const row = (n: number, w: string, kind: "wait" | "smoke" | "done") => (
    <li className="flex items-center gap-2"><span className="w-16 shrink-0">{w}</span><span className="flex flex-1 flex-wrap gap-1">{Array.from({ length: Math.min(n, 10) }, (_, i) => (<span key={i} className={cn("flex h-4 w-4 items-center justify-center rounded-sm border-2 border-foreground", kind === "done" ? "bg-foreground text-background" : "bg-card")}>{kind === "done" ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : kind === "smoke" ? <span className="block h-1.5 w-1.5 rounded-full bg-foreground" /> : null}</span>))}</span><span>{n}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-2 text-xs font-bold tabular-nums text-foreground">{row(waiting, "waiting", "wait")}{row(smoking, "smoking", "smoke")}{row(done, "done", "done")}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Runs ${waiting} waiting, ${smoking} smoking, ${done} done`}</p>
    </div>
  );
});
SmokehouseRunsRow.displayName = "SmokehouseRunsRow";

export { SmokehouseRunsRow };
