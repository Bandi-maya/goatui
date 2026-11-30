"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface UtmSourceRowProps extends Omit<LoaderBaseProps, "children"> {
  source: string;
  medium: string;
  campaign?: string;
  visits: number;
  conversions: number;
  /** Largest visit count in the table, for the share bar. */
  maxVisits: number;
}

/** Table-style row for a utm source and medium with a visits bar and conversion rate. */
export const UtmSourceRow = React.forwardRef<HTMLDivElement, UtmSourceRowProps>(({ source, medium, campaign, visits, conversions, maxVisits, className, label, ...props }, ref) => {
  const rate = visits > 0 ? (conversions / visits) * 100 : 0;
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${source} / ${medium}`} className={cn("box-border grid w-full max-w-md grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="min-w-0 truncate text-sm font-medium text-foreground">{source}<span className="font-normal text-muted-foreground"> / {medium}</span></span>
      <span className="text-right text-xs tabular-nums text-muted-foreground">{visits.toLocaleString("en-US")} visits</span>
      <span className="relative h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true"><span className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${Math.min(100, (visits / Math.max(1, maxVisits)) * 100)}%` }} /></span>
      <span className="text-right text-xs font-semibold tabular-nums text-foreground">{rate.toFixed(1)}%<span className="sr-only"> conversion</span></span>
      {campaign && <span className="col-span-2 truncate text-[11px] text-muted-foreground">{campaign}</span>}
    </div>
  );
});
UtmSourceRow.displayName = "UtmSourceRow";
