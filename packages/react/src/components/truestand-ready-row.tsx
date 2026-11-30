"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wheels in the shop. */
  jobs: TruestandJob[];
}

export interface TruestandJob {
  id: string;
  /** Wheel as written, for example Front 700c. */
  label: string;
  /** Stage the wheel is at. */
  stage: "waiting" | "stand" | "ready";
}
const NAMES = { waiting: "Waiting", stand: "On the stand", ready: "Ready" } as const;

/** A wheel stages row. One cell per wheel marked Waiting, On the stand or Ready, with a tick on the ready ones, and a line in words (1 ready, 1 on the stand, 2 waiting). Stages are props from the stand, nothing is called. */
const TruestandReadyRow = React.forwardRef<HTMLDivElement, TruestandReadyRowProps>(({ jobs, className, ...props }, ref) => {
  const n = (s: TruestandJob["stage"]) => jobs.filter((j) => j.stage === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{jobs.map((j) => (<li key={j.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", j.stage === "ready" ? "border-foreground" : j.stage === "stand" ? "border-primary" : "border-dashed border-border")}><span>{j.label}</span><span className="inline-flex items-center gap-1">{j.stage === "ready" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{NAMES[j.stage]}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${n("ready")} ready, ${n("stand")} on the stand, ${n("waiting")} waiting`}</p>
    </div>
  );
});
TruestandReadyRow.displayName = "TruestandReadyRow";

export { TruestandReadyRow };
