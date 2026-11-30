"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface TimeTrackingTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  title?: string;
  /** Preformatted elapsed, e.g. "01:24:10". */
  elapsed?: string;
  running?: boolean;
  defaultRunning?: boolean;
  onToggle?: (running: boolean) => void;
  /** Today's preformatted total, e.g. "5h 20m today". */
  todayTotal?: string;
}

/** Time tracking start/stop tile with elapsed time and today's total. */
export const TimeTrackingTile = React.forwardRef<HTMLDivElement, TimeTrackingTileProps>(function TimeTrackingTile(
  { className, title = "Migrate kanban blocks", elapsed = "01:24:10", running, defaultRunning = false, onToggle, todayTotal, ...props }, ref
) {
  const isControlled = running !== undefined;
  const [internal, setInternal] = React.useState(defaultRunning);
  const on = isControlled ? running! : internal;
  const toggle = () => {
    if (!isControlled) setInternal(!on);
    onToggle?.(!on);
  };
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="truncate text-sm font-medium text-foreground">{title}</p>
      <p aria-live="polite" className={cn("mt-1 font-mono text-2xl font-semibold tabular-nums", on ? "text-foreground" : "text-muted-foreground")}>
        {elapsed}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          aria-pressed={on}
          onClick={toggle}
          className={cn(
            "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            on ? "bg-destructive/10 text-destructive hover:bg-destructive/15" : "bg-primary text-primary-foreground hover:bg-primary/90",
            FOCUS_RING
          )}
        >
          {on ? (
            <>
              <span aria-hidden="true" className="size-2 rounded-[1px] bg-current" />
              Stop
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Start
            </>
          )}
        </button>
        {todayTotal && <span className="text-xs tabular-nums text-muted-foreground">{todayTotal}</span>}
      </div>
    </div>
  );
});
