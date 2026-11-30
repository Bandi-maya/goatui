"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopJobsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Jobs entries, each with its count. */
  kinds: TailorshopJob[];
}

export interface TailorshopJob {
  id: string;
  /** Job type as written, such as Hems. */
  label: string;
  /** Jobs of this type. */
  jobs: number;
}

/** A jobs row. A bar for each alteration type, drawn across and as long as its jobs with the name beside it, the largest solid, and a line in words (Jobs 3 types, 12 jobs, most Hems). Counts are props from the bench, display only, nothing is advised. */
const TailorshopJobsRow = React.forwardRef<HTMLDivElement, TailorshopJobsRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, x) => a + x.jobs, 0);
  const top = Math.max(0, ...kinds.map((x) => x.jobs));
  const most = kinds.find((x) => x.jobs === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{kinds.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.jobs / top) * 60 : 8)}%` }} /><span className="ml-auto">{x.jobs}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Jobs none booked" : `Jobs ${kinds.length} ${kinds.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "job" : "jobs"}, most ${most.label}`}</p>
    </div>
  );
});
TailorshopJobsRow.displayName = "TailorshopJobsRow";

export { TailorshopJobsRow };
