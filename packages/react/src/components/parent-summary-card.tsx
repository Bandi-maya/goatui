"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChildSummary { name: string; minutes: number; lessons: number; stars: number; /** Weekly goal minutes. */ goalMinutes: number; /** Skills practised. */ skills?: readonly string[]; streak?: number }
export interface ParentSummaryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  child: ChildSummary;
  /** Period label such as "This week". */
  period?: string;
  onViewDetails?: () => void;
}

/** A parent's weekly view of one child: time against the goal, lessons, stars, streak and skills practised, in plain words. */
const ParentSummaryCard = React.forwardRef<HTMLDivElement, ParentSummaryCardProps>(({ child, period = "This week", onViewDetails, className, ...props }, ref) => {
  const share = Math.min(child.minutes / child.goalMinutes, 1), met = child.minutes >= child.goalMinutes;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between"><h3 className="text-base font-semibold text-foreground">{child.name}</h3><span className="text-xs text-muted-foreground">{period}</span></div>
      <p className="mt-1 text-sm text-foreground">{child.minutes} of {child.goalMinutes} minutes{met ? ". Goal met." : `. ${child.goalMinutes - child.minutes} to go.`}</p>
      <div role="progressbar" aria-label="Learning minutes" aria-valuemin={0} aria-valuemax={child.goalMinutes} aria-valuenow={Math.min(child.minutes, child.goalMinutes)} className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary" style={{ width: `${share * 100}%` }} /></div>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center"><div><dd className="text-lg font-semibold tabular-nums text-foreground">{child.lessons}</dd><dt className="text-xs text-muted-foreground">Lessons</dt></div><div><dd className="text-lg font-semibold tabular-nums text-foreground">{child.stars}</dd><dt className="text-xs text-muted-foreground">Stars</dt></div><div><dd className="text-lg font-semibold tabular-nums text-foreground">{child.streak ?? 0}</dd><dt className="text-xs text-muted-foreground">Day streak</dt></div></dl>
      {child.skills && child.skills.length > 0 && <><p className="mt-3 text-xs text-muted-foreground">Practised</p><ul className="mt-1 flex flex-wrap gap-1">{child.skills.map((s) => <li key={s} className="rounded-md bg-muted px-2 py-0.5 text-xs text-foreground">{s}</li>)}</ul></>}
      {onViewDetails && <button type="button" onClick={onViewDetails} className="mt-3 h-10 w-full rounded-md border border-border text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">See details</button>}
    </div>
  );
});
ParentSummaryCard.displayName = "ParentSummaryCard";

export { ParentSummaryCard };
