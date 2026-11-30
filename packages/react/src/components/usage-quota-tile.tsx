"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell } from "../lib/dev-utils";

export interface UsageQuotaTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  label: string;
  used: number;
  quota: number;
  unit?: string;
  /** Daily usage for the period, drawn as small bars. */
  history?: readonly number[];
}

/** Usage against a quota, with a bar history. The numbers are always in text. */
const UsageQuotaTile = React.forwardRef<HTMLDivElement, UsageQuotaTileProps>(({ label, used, quota, unit = "calls", history, className, ...props }, ref) => {
  const max = Math.max(1, ...(history ?? [1]));
  const pct = quota > 0 ? Math.round((used / quota) * 100) : 0;
  return (
    <div ref={ref} className={cn(cardShell, "w-64", className)} {...props}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="text-2xl font-bold tabular-nums">{used.toLocaleString("en-US")}<span className="text-sm font-normal text-muted-foreground"> / {quota.toLocaleString("en-US")} {unit}</span></div>
      {history && history.length ? <div aria-hidden="true" className="mt-2 flex h-10 items-end gap-0.5">{history.map((h, i) => <span key={i} className="flex-1 rounded-t-sm bg-primary/60" style={{ height: `${Math.max(4, (h / max) * 100)}%` }} />)}</div> : null}
      <Meter value={Math.min(used, quota)} max={quota} label={`${label} used`} className="mt-2" barClassName={pct >= 100 ? "bg-destructive" : pct >= 80 ? "bg-warning" : undefined} />
      <span className="text-xs tabular-nums text-muted-foreground">{pct}% of quota used</span>
    </div>
  );
});
UsageQuotaTile.displayName = "UsageQuotaTile";

export { UsageQuotaTile };
