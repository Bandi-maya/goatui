"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell } from "../lib/dev-utils";

export interface RateLimitUsageBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  used: number;
  limit: number;
  /** For example "per minute". */
  window?: string;
  /** For example "Resets in 24 s". */
  resets?: string;
}

/** Requests used against a rate limit. Warns from 80 percent and states when the limit is reached. */
const RateLimitUsageBar = React.forwardRef<HTMLDivElement, RateLimitUsageBarProps>(({ used, limit, window = "per minute", resets, className, ...props }, ref) => {
  const pct = limit > 0 ? (used / limit) * 100 : 0;
  const state = pct >= 100 ? "Limit reached" : pct >= 80 ? "Close to the limit" : null;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div className="flex justify-between text-sm"><strong>Rate limit</strong><span className="tabular-nums text-muted-foreground">{used.toLocaleString("en-US")} of {limit.toLocaleString("en-US")} {window}</span></div>
      <Meter value={Math.min(used, limit)} max={limit} label="Rate limit used" className="mt-2 h-3" barClassName={pct >= 100 ? "bg-destructive" : pct >= 80 ? "bg-warning" : undefined} />
      <p role="status" className={cn("mt-2 min-h-4 text-xs", pct >= 100 ? "font-semibold text-destructive" : "text-warning")}>{state ?? ""}{state && resets ? ` · ${resets}` : ""}</p>
      {!state && resets ? <p className="text-xs text-muted-foreground">{resets}</p> : null}
    </div>
  );
});
RateLimitUsageBar.displayName = "RateLimitUsageBar";

export { RateLimitUsageBar };
