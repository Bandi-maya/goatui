"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RestrictedFundBalanceTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  restricted?: number;
  unrestricted?: number;
  purpose?: string;
}

const fmt = (n: number) => n.toLocaleString("en-IN");

/** Restricted fund balance tile: restricted and unrestricted money side by side with the restriction purpose. */
export const RestrictedFundBalanceTile = React.forwardRef<HTMLDivElement, RestrictedFundBalanceTileProps>(function RestrictedFundBalanceTile(
  { className, restricted = 640000, unrestricted = 1200000, purpose = "Restricted to the rural scholarship programme", ...props }, ref
) {
  const total = restricted + unrestricted;
  const pct = total ? Math.round((restricted / total) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Fund balance</p>
      <p className="text-xl font-semibold tabular-nums text-foreground">{fmt(total)}</p>
      <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-muted" role="img" aria-label={`${pct}% restricted`}>
        <div className="h-full bg-warning" style={{ width: `${pct}%` }} />
        <div className="h-full bg-success" style={{ width: `${100 - pct}%` }} />
      </div>
      <div className="mt-1.5 flex justify-between gap-3 text-xs tabular-nums text-foreground">
        <span><span className="text-warning">Restricted</span> {fmt(restricted)}</span>
        <span><span className="text-success">Free</span> {fmt(unrestricted)}</span>
      </div>
      <p className="mt-1.5 break-words text-xs text-muted-foreground">{purpose}</p>
    </div>
  );
});
