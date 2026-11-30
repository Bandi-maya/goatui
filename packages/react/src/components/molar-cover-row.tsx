"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MolarCoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Yearly limit. */
  limit: number;
  /** Amount used so far. */
  used: number;
  /** Currency symbol. */
  currency?: string;
  /** Renewal date as written. */
  renewsOn?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A yearly cover row. A bar for the part of the yearly limit used, the used and the left amounts in words ($400.00 of $1000.00 used, $600.00 left) and the renewal date. The frame turns to the warning token once the limit is used up. Figures are props from the insurer's statement, nothing is claimed. */
const MolarCoverRow = React.forwardRef<HTMLDivElement, MolarCoverRowProps>(({ limit, used, currency = "$", renewsOn, className, ...props }, ref) => {
  const left = Math.max(0, limit - used);
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[left === 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(used, limit)} aria-label="Cover used" className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{money(used, currency)} of {money(limit, currency)} used, {money(left, currency)} left</p>
      {renewsOn && <p className="text-xs text-muted-foreground">Renews {renewsOn}</p>}
    </div>
  );
});
MolarCoverRow.displayName = "MolarCoverRow";

export { MolarCoverRow };
