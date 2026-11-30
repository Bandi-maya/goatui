"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials, money } from "../lib/np-utils";

export interface DonorWallRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Donor name. Ignored when anonymous. */
  name: string;
  amount: number;
  anonymous?: boolean;
  message?: string;
  when?: string;
  currency?: string;
}

/** One donor on a donor wall. Anonymous donors show as "Anonymous" with no initials. */
const DonorWallRow = React.forwardRef<HTMLDivElement, DonorWallRowProps>(({ name, amount, anonymous = false, message, when, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-[460px] items-start gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    {anonymous ? <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">?</span> : <Initials name={name} />}
    <div className="min-w-0 flex-1">
      <div className="flex items-baseline justify-between gap-2"><strong className="truncate text-sm">{anonymous ? "Anonymous" : name}</strong><span className="text-sm font-bold tabular-nums">{money(amount, currency)}</span></div>
      {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
      {when ? <span className="text-xs text-muted-foreground">{when}</span> : null}
    </div>
  </div>
));
DonorWallRow.displayName = "DonorWallRow";

export { DonorWallRow };
