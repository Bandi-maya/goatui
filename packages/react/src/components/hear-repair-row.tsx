"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearRepairStage {
  id: string;
  /** Stage name, for example At the lab. */
  label: string;
  /** Date reached as written. */
  date?: string;
}

export interface HearRepairRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** What is being repaired, for example Right aid. */
  item: string;
  /** Repair ticket as written. */
  ticket?: string;
  /** Stages in order. */
  stages: HearRepairStage[];
  /** Id of the stage the repair has reached, set by the parent. */
  current: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hearing aid repair status row. The item and ticket, and the stages in order with a tick for each stage passed, a filled dot for the current one and an empty ring for the rest, plus the date it was reached. The last stage turns the frame to the success token. A line writes the stage number and name. The stage is a prop. */
const HearRepairRow = React.forwardRef<HTMLDivElement, HearRepairRowProps>(({ item, ticket, stages, current, className, ...props }, ref) => {
  const ci = stages.findIndex((s) => s.id === current);
  const done = ci >= 0 && ci === stages.length - 1;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[done ? "success" : "plain"], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{item}</p>{ticket && <p className="text-xs text-muted-foreground">Ticket {ticket}</p>}</div>
      <ol aria-label="Repair stages" className="mt-2 flex flex-col gap-2">
        {stages.map((s, i) => { const state = ci < 0 ? "todo" : i < ci ? "past" : i === ci ? "now" : "todo"; return (
          <li key={s.id} aria-current={state === "now" ? "step" : undefined} className="flex items-center gap-3">
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2", state === "past" ? "border-foreground bg-foreground text-background" : state === "now" ? "border-primary bg-primary" : "border-border bg-card")}>{state === "past" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 flex-1 text-sm text-foreground"><span className={state === "now" ? "font-semibold" : ""}>{s.label}</span>{s.date && state !== "todo" && <span className="block text-xs text-muted-foreground">{s.date}</span>}</span>
          </li>); })}
      </ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ci >= 0 ? `Stage ${ci + 1} of ${stages.length}, ${stages[ci].label}` : "Stage not known"}</p>
    </div>
  );
});
HearRepairRow.displayName = "HearRepairRow";

export { HearRepairRow };
