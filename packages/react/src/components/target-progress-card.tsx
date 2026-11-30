"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TargetProgressCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  /** Value at the start. */
  start: number;
  current: number;
  target: number;
  unit?: string;
  /** Deadline text such as "by 31 Dec". */
  deadline?: string;
  /** Days left, used to say how much per day is needed. */
  daysLeft?: number;
  onLog?: () => void;
}

/** A goal that can go up or down. A bar tracks the way from start to target, with text for how far is left and the pace needed per day. */
const TargetProgressCard = React.forwardRef<HTMLDivElement, TargetProgressCardProps>(({ title, start, current, target, unit = "", deadline, daysLeft, onLog, className, ...props }, ref) => {
  const span = target - start || 1, share = Math.min(Math.max((current - start) / span, 0), 1), left = Math.abs(target - current), done = share >= 1;
  const perDay = daysLeft && daysLeft > 0 ? left / daysLeft : null;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">{title}</h3>{deadline && <span className="text-xs text-muted-foreground">{deadline}</span>}</div>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{current}<span className="text-sm font-normal text-muted-foreground"> {unit} of {target} {unit}</span></p>
      <div role="progressbar" aria-label={title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(share * 100)} className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${share * 100}%` }} /></div>
      <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">{done ? "Goal reached" : `${Math.round(share * 100)}% · ${Math.round(left * 10) / 10} ${unit} to go`}{perDay != null && !done ? ` · ${Math.round(perDay * 100) / 100} ${unit} a day` : ""}</p>
      {onLog && <button type="button" onClick={onLog} className="mt-3 h-10 rounded-md border border-border px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Log progress</button>}
    </div>
  );
});
TargetProgressCard.displayName = "TargetProgressCard";

export { TargetProgressCard };
