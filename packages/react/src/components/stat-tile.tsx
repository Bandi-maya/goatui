import * as React from "react";
import { cn } from "../lib/utils";

export interface StatTileProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
  /** Change versus the previous period, as a number in percent. Sign sets the colour and arrow. */
  delta?: number;
  /** Text after the delta, e.g. "vs last month". */
  deltaLabel?: string;
  /** Icon node shown top right. */
  icon?: React.ReactNode;
}

/** Single metric with an optional change indicator. */
const StatTile = React.forwardRef<HTMLDivElement, StatTileProps>(({ label, value, delta, deltaLabel, icon, className, ...props }, ref) => {
  const up = (delta ?? 0) >= 0;
  return (
    <div ref={ref} className={cn("rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-muted-foreground">{label}</p>
        {icon ? <span aria-hidden className="text-muted-foreground">{icon}</span> : null}
      </div>
      <p className="mt-2 text-3xl font-bold tabular-nums tracking-tight">{value}</p>
      {delta !== undefined ? (
        <p data-delta className={cn("mt-2 text-xs", up ? "text-success" : "text-destructive")}>
          <span aria-hidden>{up ? "▲" : "▼"} </span>
          <span className="sr-only">{up ? "Up " : "Down "}</span>
          {Math.abs(delta)}%{deltaLabel ? <span className="ml-1 text-muted-foreground">{deltaLabel}</span> : null}
        </p>
      ) : null}
    </div>
  );
});
StatTile.displayName = "StatTile";
export { StatTile };
