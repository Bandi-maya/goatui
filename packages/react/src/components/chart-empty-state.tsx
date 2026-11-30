"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChartEmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** "empty" has no data, "loading" shows a skeleton, "error" failed to load. */
  state?: "empty" | "loading" | "error";
  title?: string;
  description?: string;
  /** Button or link, such as Retry or Change filters. */
  action?: React.ReactNode;
  /** Height in px so the chart does not jump. Default 220. */
  height?: number;
}

const copy = { empty: ["No data for this range", "Try a wider date range or fewer filters."], loading: ["Loading chart", ""], error: ["Chart could not load", "Check your connection and try again."] } as const;

/** Placeholder that holds a chart's space for empty, loading and error. Loading is a quiet skeleton (still under reduced motion) with aria-busy; error is an alert. Drawn bars, no illustration. */
export function ChartEmptyState({ state = "empty", title, description, action, height = 220, className, ...props }: ChartEmptyStateProps) {
  const [t, d] = copy[state];
  const bars = [40, 65, 50, 80, 55, 70];
  return (
    <div role={state === "error" ? "alert" : "status"} aria-busy={state === "loading" || undefined} className={cn("flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card p-6 text-center text-card-foreground", className)} style={{ minHeight: height }} {...props}>
      <div aria-hidden className="flex h-14 items-end gap-1.5">
        {bars.map((h, i) => <span key={i} className={cn("w-3 rounded-t bg-muted", state === "loading" && "animate-pulse motion-reduce:animate-none", state === "error" && "bg-destructive/30")} style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }} />)}
      </div>
      <p className="text-sm font-medium">{title ?? t}</p>
      {(description ?? d) && <p className="max-w-xs text-sm text-muted-foreground">{description ?? d}</p>}
      {action}
    </div>
  );
}
