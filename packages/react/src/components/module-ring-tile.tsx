"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ModuleRingTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Module name. */
  module: string;
  /** Lessons finished. */
  done: number;
  /** Lessons in the module. */
  total: number;
  /** Minutes of content left. */
  minutesLeft?: number;
}

/** A module progress tile with a ring drawn from a stroke dash, the percent in the middle, and the count in words (N of M lessons). When complete the ring is solid and a tick and Module complete show. */
const ModuleRingTile = React.forwardRef<HTMLDivElement, ModuleRingTileProps>(({ module, done, total, minutesLeft, className, ...props }, ref) => {
  const pct = total > 0 ? Math.round((Math.min(done, total) / total) * 100) : 0;
  const r = 28;
  const c = 2 * Math.PI * r;
  const complete = total > 0 && done >= total;
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm items-center gap-4 rounded-md border border-border bg-card p-4", className)} {...props}>
      <div role="progressbar" aria-label={`${module} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="relative h-20 w-20 shrink-0">
        <svg viewBox="0 0 72 72" className="h-20 w-20 -rotate-90" aria-hidden>
          <circle cx="36" cy="36" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-muted" />
          <circle cx="36" cy="36" r={r} fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray={`${(pct / 100) * c} ${c}`} className="text-foreground transition-[stroke-dasharray] duration-200 ease-out motion-reduce:transition-none" />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-base font-semibold tabular-nums text-foreground">{complete ? <svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : `${pct}%`}</span>
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{module}</p>
        <p className="text-sm text-foreground">{done} of {total} lessons</p>
        <p className="text-xs text-muted-foreground">{complete ? "Module complete" : minutesLeft !== undefined ? `${minutesLeft} min left` : "In progress"}</p>
      </div>
    </div>
  );
});
ModuleRingTile.displayName = "ModuleRingTile";

export { ModuleRingTile };
