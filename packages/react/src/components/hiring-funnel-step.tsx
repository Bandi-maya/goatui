"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HiringFunnelStepProps {
  stage: string;
  count: number;
  /** Count at the top of the funnel; width and conversion are measured against it. */
  top: number;
  /** Count at the previous stage, to show step conversion. */
  previous?: number;
  className?: string;
}

/** One funnel bar. Width is the share of the top stage; the step conversion is written as text. */
function HiringFunnelStep({ stage, count, top, previous, className }: HiringFunnelStepProps) {
  const w = top > 0 ? Math.max(2, Math.min(100, (count / top) * 100)) : 0;
  const conv = previous && previous > 0 ? Math.round((count / previous) * 100) : null;
  return (
    <div className={cn("w-full text-card-foreground", className)}>
      <div className="mb-1 flex items-baseline justify-between text-sm"><span className="font-medium text-foreground">{stage}</span><span className="tabular-nums text-muted-foreground">{count}{conv !== null ? `, ${conv} percent of previous` : ""}</span></div>
      <div role="meter" aria-label={`${stage} share of top of funnel`} aria-valuemin={0} aria-valuemax={top} aria-valuenow={count} className="h-6 rounded-lg bg-muted"><div className="h-full rounded-lg bg-primary transition-[width] duration-300 ease-out motion-reduce:transition-none" style={{ width: `${w}%` }} /></div>
    </div>
  );
}

export { HiringFunnelStep };
