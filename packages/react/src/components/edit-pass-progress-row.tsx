"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EditPassProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  pass?: string;
  percent?: number;
  minutesCut?: number;
}

/** Edit pass progress row: one edit pass with percent done and minutes trimmed. */
export const EditPassProgressRow = React.forwardRef<HTMLDivElement, EditPassProgressRowProps>(function EditPassProgressRow(
  { className, pass = "Pass 2: tighten pauses and filler", percent = 60, minutesCut = 6, ...props }, ref
) {
  const p = Math.max(0, Math.min(100, percent));
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{pass}</p>
        <p className="shrink-0 text-xs font-semibold tabular-nums text-foreground">{p}%</p>
      </div>
      <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label={`${pass}: ${p}% done`}>
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", p >= 100 ? "bg-success" : "bg-primary")} style={{ width: `${p}%` }} />
      </div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{minutesCut} min trimmed so far</p>
    </div>
  );
});
