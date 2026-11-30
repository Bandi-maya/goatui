"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TopItem { id: string; label: string; value: number }

export interface TopItemsWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  heading: string;
  items: readonly TopItem[];
  /** How many rows to show before a Show all button. */
  limit?: number;
  format?: (n: number) => string;
  onItemSelect?: (id: string) => void;
}

/** Top N by a number, with a bar behind each row. A Show all button expands the rest. Good for pages, sources and products. */
const TopItemsWidget = React.forwardRef<HTMLDivElement, TopItemsWidgetProps>(({ heading, items, limit = 5, format = (n) => n.toLocaleString(), onItemSelect, className, ...props }, ref) => {
  const [all, setAll] = React.useState(false);
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const max = sorted[0]?.value || 1;
  const rows = all ? sorted : sorted.slice(0, limit);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="mb-2 px-1 text-sm font-medium text-foreground">{heading}</p>
      <ul className="flex flex-col gap-1">
        {rows.map((r) => (
          <li key={r.id}>
            <button type="button" onClick={() => onItemSelect?.(r.id)} className="relative flex min-h-10 w-full items-center justify-between gap-3 overflow-hidden rounded-md px-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span aria-hidden className="absolute inset-y-0 left-0 rounded-md bg-muted" style={{ width: `${(r.value / max) * 100}%` }} />
              <span className="relative truncate text-sm text-foreground">{r.label}</span>
              <span className="relative text-sm tabular-nums text-foreground">{format(r.value)}</span>
            </button>
          </li>
        ))}
      </ul>
      {sorted.length > limit && <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)} className="mt-2 h-9 w-full rounded-md text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{all ? "Show fewer" : `Show all ${sorted.length}`}</button>}
    </div>
  );
});
TopItemsWidget.displayName = "TopItemsWidget";

export { TopItemsWidget };
