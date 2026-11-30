"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CoverageLimitBarRowProps extends Base {
  coverage: string;
  /** Amount used so far. */
  used: number;
  /** Coverage limit. */
  limit: number;
  /** Formats an amount. Default is US dollars. */
  format?: (n: number) => string;
}

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Coverage limit bar. Says Near limit at 90 percent and At limit when used reaches the limit. */
export const CoverageLimitBarRow = React.forwardRef<HTMLDivElement, CoverageLimitBarRowProps>(({ coverage, used, limit, format = fmt, className, label, ...props }, ref) => {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const state = used >= limit ? "At limit" : pct >= 90 ? "Near limit" : null;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? coverage}</p>
        {state && <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", used >= limit ? "bg-destructive/15" : "bg-warning/20")}>{state}</span>}
      </div>
      <div role="progressbar" aria-label={`${coverage} used`} aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(used, limit)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", used >= limit ? "bg-destructive" : pct >= 90 ? "bg-warning" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{format(used)} of {format(limit)} used</p>
    </div>
  );
});
CoverageLimitBarRow.displayName = "CoverageLimitBarRow";
