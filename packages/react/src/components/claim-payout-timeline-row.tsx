"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ClaimPayoutTimelineRowProps extends Base {
  /** Steps in order. The first step not done is marked Next. */
  steps: { label: string; /** Date text, shown when done. */ date?: string; done: boolean }[];
}

/** Claim payout timeline. Each step says Done, Next or Waiting. */
export const ClaimPayoutTimelineRow = React.forwardRef<HTMLDivElement, ClaimPayoutTimelineRowProps>(({ steps, className, label, ...props }, ref) => {
  const nextIndex = steps.findIndex((s) => !s.done);
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card p-3", className)} {...props}>
      <ol aria-label={label ?? "Claim payout"} className="m-0 flex list-none flex-col gap-1.5 p-0">
      {steps.map((s, i) => {
        const state = s.done ? "Done" : i === nextIndex ? "Next" : "Waiting";
        return (
          <li key={s.label} className="flex items-center gap-3">
            <span aria-hidden className={cn("h-2.5 w-2.5 shrink-0 rounded-full", s.done ? "bg-success" : i === nextIndex ? "bg-primary" : "bg-muted-foreground/40")} />
            <span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{s.label}</span>
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{s.done && s.date ? `${state}, ${s.date}` : state}</span>
          </li>
        );
      })}
      </ol>
    </div>
  );
});
ClaimPayoutTimelineRow.displayName = "ClaimPayoutTimelineRow";
