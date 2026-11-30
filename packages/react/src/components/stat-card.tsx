import * as React from "react";
import { cn } from "../lib/utils";

export interface StatCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  label: string;
  value: React.ReactNode;
  /** Change versus the previous period, in percent. Positive is shown as an increase. */
  delta?: number;
  deltaLabel?: string;
  /** Set when a lower number is better, so a drop reads as good news. */
  invertDelta?: boolean;
  icon?: React.ReactNode;
  /** Slot for a Sparkline or other trend. */
  trend?: React.ReactNode;
}

/** Headline metric with an optional change indicator and trend slot. */
const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ label, value, delta, deltaLabel, invertDelta = false, icon, trend, className, ...props }, ref) => {
    const good = delta === undefined ? undefined : invertDelta ? delta < 0 : delta > 0;
    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{label}</span>
          {icon && <span aria-hidden>{icon}</span>}
        </div>
        <div className="mt-1.5 flex items-end justify-between gap-3">
          <span className="text-2xl font-semibold tabular-nums">{value}</span>
          {trend}
        </div>
        {delta !== undefined && (
          <p data-delta className={cn("mt-1 text-xs tabular-nums", delta === 0 ? "text-muted-foreground" : good ? "text-success" : "text-destructive")}>
            {delta > 0 ? "+" : ""}
            {delta}%{deltaLabel ? <span className="ml-1 text-muted-foreground">{deltaLabel}</span> : null}
          </p>
        )}
      </div>
    );
  }
);
StatCard.displayName = "StatCard";

export { StatCard };
