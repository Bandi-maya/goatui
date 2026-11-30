"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RouteStop { id: string; aisle: string; items: number; done?: boolean }

export interface ShoppingRouteStripProps extends React.HTMLAttributes<HTMLOListElement> {
  /** Stops in walking order. */
  stops: readonly RouteStop[];
}

/** The walk through the shop as a path of numbered stops. Finished stops are filled with a tick, the first open stop is marked Next, and each shows the item count. A line under the path says how many items are left. */
const ShoppingRouteStrip = React.forwardRef<HTMLOListElement, ShoppingRouteStripProps>(({ stops, className, ...props }, ref) => {
  const next = stops.findIndex((s) => !s.done), left = stops.filter((s) => !s.done).reduce((a, s) => a + s.items, 0);
  return (
    <div className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)}>
      <ol ref={ref} className="flex items-start" aria-label="Shopping route" {...props}>
        {stops.map((s, i) => (
          <li key={s.id} aria-current={i === next ? "step" : undefined} className="relative flex min-w-0 flex-1 flex-col items-center gap-1 text-center">
            {i > 0 && <span aria-hidden className={cn("absolute right-1/2 top-3.5 h-0.5 w-full", stops[i - 1].done ? "bg-foreground" : "bg-border")} />}
            <span aria-hidden className={cn("relative flex h-7 w-7 items-center justify-center rounded-md border-2 border-foreground text-xs font-semibold tabular-nums", s.done ? "bg-foreground text-background" : i === next ? "bg-card text-foreground ring-2 ring-foreground ring-offset-2 ring-offset-card" : "border-border bg-card text-muted-foreground")}>{s.done ? <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i + 1}</span>
            <span className="w-full break-words px-0.5 text-xs font-semibold leading-tight text-foreground">{s.aisle}</span>
            <span className="text-xs text-muted-foreground">{i === next ? "Next, " : ""}{s.items} item{s.items === 1 ? "" : "s"}</span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{left === 0 ? "All items picked." : `${left} item${left === 1 ? "" : "s"} left.`}</p>
    </div>
  );
});
ShoppingRouteStrip.displayName = "ShoppingRouteStrip";

export { ShoppingRouteStrip };
