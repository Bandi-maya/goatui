"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FunnelDropoffRowProps extends Omit<LoaderBaseProps, "children"> {
  step: string;
  count: number;
  /** Count at the previous step. Omit for the first step. */
  previous?: number;
  /** Count at the top of the funnel, for the width bar. */
  total: number;
  locale?: string;
}

/** Funnel step row that shows the count, share of the top and the drop-off from the previous step. */
export const FunnelDropoffRow = React.forwardRef<HTMLDivElement, FunnelDropoffRowProps>(({ step, count, previous, total, locale = "en-US", className, label, ...props }, ref) => {
  const nf = new Intl.NumberFormat(locale);
  const share = total > 0 ? (count / total) * 100 : 0;
  const drop = previous && previous > 0 ? ((previous - count) / previous) * 100 : null;
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${step}, ${nf.format(count)}`} className={cn("box-border grid w-full gap-1.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3 text-xs"><span className="font-medium text-foreground">{step}</span><span className="tabular-nums text-muted-foreground"><span className="font-semibold text-foreground">{nf.format(count)}</span>, {share.toFixed(1)}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-muted" role="presentation"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, Math.max(0, share))}%` }} /></div>
      {drop !== null && <span className={cn("text-[11px] tabular-nums", drop >= 50 ? "font-semibold text-destructive" : "text-muted-foreground")}>{drop <= 0 ? "No drop-off" : `-${drop.toFixed(1)}% from previous`}</span>}
    </div>
  );
});
FunnelDropoffRow.displayName = "FunnelDropoffRow";
