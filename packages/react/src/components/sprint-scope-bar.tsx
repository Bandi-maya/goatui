import * as React from "react";
import { cn } from "../lib/utils";

export interface SprintScopeBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  dates: string;
  daysLeft: number;
  /** Issue counts by state. */
  counts: { done: number; doing: number; todo: number };
  /** Points added after the sprint started. */
  addedPoints?: number;
}

/** A sprint summary: name, dates, days left, and one stacked bar for done, in progress and to do. Added scope shows as a note beside the counts. */
const SprintScopeBar = React.forwardRef<HTMLElement, SprintScopeBarProps>(({ name, dates, daysLeft, counts, addedPoints = 0, className, ...props }, ref) => {
  const total = counts.done + counts.doing + counts.todo;
  const pct = total ? Math.round((counts.done / total) * 100) : 0;
  const seg = (n: number) => (total ? (n / total) * 100 + "%" : "0%");
  return (
    <section ref={ref} aria-label={name} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><h3 className="m-0 text-base font-semibold text-foreground">{name}</h3><p className="m-0 text-xs text-muted-foreground">{dates} · {daysLeft === 0 ? "ends today" : daysLeft + (daysLeft === 1 ? " day left" : " days left")}</p></div>
      <div role="img" aria-label={pct + "% done. " + counts.done + " done, " + counts.doing + " in progress, " + counts.todo + " to do"} className="mt-3 flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
        <span className="bg-emerald-500" style={{ width: seg(counts.done) }} /><span className="bg-sky-500" style={{ width: seg(counts.doing) }} />
      </div>
      <ul aria-hidden className="m-0 mt-2 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs tabular-nums text-muted-foreground">
        <li className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" />{counts.done} done</li>
        <li className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-sky-500" />{counts.doing} in progress</li>
        <li className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-muted-foreground/40" />{counts.todo} to do</li>
        {addedPoints > 0 && <li className="text-amber-600">+{addedPoints} points added</li>}
      </ul>
    </section>
  );
});
SprintScopeBar.displayName = "SprintScopeBar";
export { SprintScopeBar };
