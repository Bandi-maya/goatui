"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface RoadmapQuarterHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  quarter?: string;
  range?: string;
  themeCount?: number;
  /** 0-100 completion across the quarter's themes. */
  progress?: number;
  defaultCollapsed?: boolean;
  onToggle?: (collapsed: boolean) => void;
}

/** Roadmap quarter column header: quarter label, range, theme count, progress, collapse toggle. */
export const RoadmapQuarterHeader = React.forwardRef<HTMLDivElement, RoadmapQuarterHeaderProps>(function RoadmapQuarterHeader(
  { className, quarter = "Q1 2027", range = "Jan - Mar", themeCount = 4, progress = 35, defaultCollapsed = false, onToggle, ...props }, ref
) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  return (
    <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-expanded={!collapsed}
          aria-label={`Toggle ${quarter} column`}
          onClick={() => { const next = !collapsed; setCollapsed(next); onToggle?.(next); }}
          className={cn("flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground", FOCUS_RING)}
        >
          <ChevronDownIcon className={cn("transition-transform duration-150 ease-out motion-reduce:transition-none", collapsed && "-rotate-90")} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-semibold text-foreground">{quarter}</p>
          <p className="text-xs text-muted-foreground">{range} · {themeCount} themes</p>
        </div>
        <span className="shrink-0 text-xs font-medium tabular-nums text-muted-foreground">{progress}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-label={`${quarter} completion`}
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${Math.min(100, progress)}%` }} />
      </div>
    </div>
  );
});
