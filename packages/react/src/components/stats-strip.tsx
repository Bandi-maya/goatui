import * as React from "react";
import { cn } from "../lib/utils";

export interface StatsStripItem {
  label: string;
  value: React.ReactNode;
  hint?: string;
}

export interface StatsStripProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "children"> {
  items: readonly StatsStripItem[];
  /** Columns on wide screens. Two on narrow screens. */
  columns?: 2 | 3 | 4;
}

const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" } as const;

/** Row of big numbers for marketing pages. Semantic dl, so each value is tied to its label. */
const StatsStrip = React.forwardRef<HTMLDListElement, StatsStripProps>(({ items, columns = 4, className, ...props }, ref) => (
  <dl ref={ref} className={cn("grid grid-cols-2 gap-6", cols[columns], className)} {...props}>
    {items.map((it) => (
      <div key={it.label} className="flex flex-col-reverse text-center sm:text-left">
        <dt className="mt-1 text-xs font-medium text-foreground">
          {it.label}
          {it.hint && <span className="block font-normal text-muted-foreground">{it.hint}</span>}
        </dt>
        <dd className="text-3xl font-semibold tabular-nums tracking-tight text-foreground">{it.value}</dd>
      </div>
    ))}
  </dl>
));
StatsStrip.displayName = "StatsStrip";

export { StatsStrip };
