"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface StudentProgressCohortTileProps extends Base {
  /** Students who finished the current module. */
  finished: number;
  /** Students in the cohort. */
  students: number;
}

/** Cohort progress tile. Says N of M students finished the module. */
export const StudentProgressCohortTile = React.forwardRef<HTMLDivElement, StudentProgressCohortTileProps>(({ finished, students, className, label, ...props }, ref) => {
  const pct = students > 0 ? Math.min(100, Math.round((finished / students) * 100)) : 0;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Cohort progress"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{pct}%</p>
      <div role="progressbar" aria-label="Students finished" aria-valuemin={0} aria-valuemax={students} aria-valuenow={finished} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{finished} of {students} students finished</p>
    </div>
  );
});
StudentProgressCohortTile.displayName = "StudentProgressCohortTile";
