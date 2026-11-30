import * as React from "react";
import { cn } from "../lib/utils";
import { DeltaChip } from "./delta-chip";

export interface CompareStatPairProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  current: number;
  previous: number;
  currentLabel?: string;
  previousLabel?: string;
  formatValue?: (n: number) => string;
  good?: "up" | "down";
}

/** Two numbers side by side, this period and the one before, with the percent change between them. */
const CompareStatPair = React.forwardRef<HTMLDivElement, CompareStatPairProps>(
  ({ title, current, previous, currentLabel = "This period", previousLabel = "Previous", formatValue = (n) => n.toLocaleString("en-US"), good = "up", className, ...props }, ref) => {
    const change = previous === 0 ? 0 : ((current - previous) / Math.abs(previous)) * 100;
    const rounded = Math.round(change * 10) / 10;
    return (
      <div ref={ref} className={cn("grid gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <DeltaChip value={rounded} good={good} context={`versus ${previousLabel.toLowerCase()}`} />
        </div>
        <dl className="grid grid-cols-2 gap-4">
          <div><dt className="text-xs text-muted-foreground">{currentLabel}</dt><dd data-current className="text-2xl font-semibold">{formatValue(current)}</dd></div>
          <div><dt className="text-xs text-muted-foreground">{previousLabel}</dt><dd data-previous className="text-2xl font-semibold text-muted-foreground">{formatValue(previous)}</dd></div>
        </dl>
      </div>
    );
  }
);
CompareStatPair.displayName = "CompareStatPair";
export { CompareStatPair };
