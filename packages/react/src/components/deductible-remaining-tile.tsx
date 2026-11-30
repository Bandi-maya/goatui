"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DeductibleRemainingTileProps extends Base {
  /** Amount already counted toward the deductible. */
  paid: number;
  /** Full deductible. */
  total: number;
  /** Formats an amount. Default is US dollars. */
  format?: (n: number) => string;
}

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Deductible remaining tile with a bar. Says Deductible met once paid reaches the total. */
export const DeductibleRemainingTile = React.forwardRef<HTMLDivElement, DeductibleRemainingTileProps>(({ paid, total, format = fmt, className, label, ...props }, ref) => {
  const met = paid >= total;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Deductible"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{met ? "Deductible met" : `${format(total - paid)} left`}</p>
      <div role="progressbar" aria-label="Deductible met" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(paid, total)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", met ? "bg-success" : "bg-primary")} style={{ width: `${total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : 0}%` }} /></div>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{format(Math.min(paid, total))} of {format(total)}</p>
    </div>
  );
});
DeductibleRemainingTile.displayName = "DeductibleRemainingTile";
