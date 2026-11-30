"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TenantUsageRowProps extends React.HTMLAttributes<HTMLDivElement> {
  tenant: string;
  plan?: string;
  /** Calls so far this period. */
  calls: number;
  /** Quota for the period. */
  quota: number;
  /** Requests rejected for rate limiting. */
  throttled?: number;
  /** Daily call counts for the small chart. */
  daily?: readonly number[];
  onOpen?: () => void;
}

const num = (n: number) => (n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

/** API usage for one tenant. A bar shows calls against quota with a tick at 80 percent, and over quota the row gets a heavy border and says Over quota. Throttled calls and a daily chart sit on the right. */
const TenantUsageRow = React.forwardRef<HTMLDivElement, TenantUsageRowProps>(({ tenant, plan, calls, quota, throttled = 0, daily = [], onOpen, className, ...props }, ref) => {
  const share = calls / quota, over = share > 1, max = Math.max(...daily, 1);
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-4 rounded-md border bg-card px-3 py-2", over ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-0 basis-36">
        <button type="button" onClick={onOpen} className={cn("block max-w-full truncate rounded-md text-left text-sm font-semibold text-foreground", onOpen && "underline-offset-4 hover:underline", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{tenant}</button>
        {plan && <p className="text-xs text-muted-foreground">{plan}</p>}
      </div>
      <div className="min-w-40 flex-1">
        <div role="progressbar" aria-label={`${tenant} quota used`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(share, 1) * 100)} className="relative h-3 overflow-hidden rounded-md border border-foreground bg-card">
          <div className="h-full bg-foreground" style={{ width: `${Math.min(share, 1) * 100}%` }} />
          <span aria-hidden className="absolute inset-y-0 left-[80%] w-px bg-background mix-blend-difference" />
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground"><span className="font-medium text-foreground">{num(calls)}</span> of {num(quota)} calls, {Math.round(share * 100)}%{over ? ". Over quota" : share >= 0.8 ? ". Near quota" : ""}</p>
      </div>
      {daily.length > 0 && <div aria-hidden className="flex h-8 w-24 items-end gap-0.5">{daily.map((d, i) => <span key={i} className="flex-1 rounded-[2px] bg-foreground" style={{ height: `${Math.max((d / max) * 100, 6)}%`, opacity: 0.5 }} />)}</div>}
      <p className="w-20 text-right text-xs tabular-nums text-muted-foreground"><span className="block text-sm font-semibold text-foreground">{num(throttled)}</span>throttled</p>
    </div>
  );
});
TenantUsageRow.displayName = "TenantUsageRow";

export { TenantUsageRow };
