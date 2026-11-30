import * as React from "react";
import { cn } from "../lib/utils";

export interface StatItem {
  label: string;
  value: React.ReactNode;
}

export interface StatsRowProps extends React.HTMLAttributes<HTMLDListElement> {
  stats: StatItem[];
  /** Visual style. "divided" puts rules between stats, "plain" has none. */
  variant?: "divided" | "plain";
}

/** Row of headline numbers, built as a description list. */
const StatsRow = React.forwardRef<HTMLDListElement, StatsRowProps>(({ stats, variant = "divided", className, ...props }, ref) => (
  <dl
    ref={ref}
    className={cn("grid gap-6 text-center sm:grid-flow-col sm:auto-cols-fr", variant === "divided" && "sm:divide-x sm:divide-border", className)}
    {...props}
  >
    {stats.map((s) => (
      <div key={s.label} data-stat className="px-4">
        <dd className="text-4xl font-extrabold tabular-nums tracking-tight text-foreground">{s.value}</dd>
        <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
      </div>
    ))}
  </dl>
));
StatsRow.displayName = "StatsRow";
export { StatsRow };
