"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryTrialsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Saddles out on trial. */
  trials: SaddleryTrial[];
}

export interface SaddleryTrial {
  id: string;
  /** Saddle as written. */
  label: string;
  /** Day of the trial. */
  day: number;
  /** Last day of the trial, set by the parent. */
  limit: number;
}

/** A saddles on trial row. A bar for each saddle filled to the day of its trial with the day over the limit written beside it, and a line in words (Trials 3 out, 1 past its limit). Days are props from the counter, display only, nothing is advised. */
const SaddleryTrialsRow = React.forwardRef<HTMLDivElement, SaddleryTrialsRowProps>(({ trials, className, ...props }, ref) => {
  const past = trials.filter((t) => t.day > t.limit).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", past > 0 ? "border-warning" : "border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{trials.map((t) => (<li key={t.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-16 shrink-0 truncate">{t.label}</span><span className="h-3 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${Math.min(100, (t.day / Math.max(1, t.limit)) * 100)}%` }} /></span><span className="shrink-0">{t.day > t.limit ? `day ${t.day}, past` : `day ${t.day} of ${t.limit}`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{trials.length === 0 ? "Trials none out" : past > 0 ? `Trials ${trials.length} out, ${past} past its limit` : `Trials ${trials.length} out, none past its limit`}</p>
    </div>
  );
});
SaddleryTrialsRow.displayName = "SaddleryTrialsRow";

export { SaddleryTrialsRow };
