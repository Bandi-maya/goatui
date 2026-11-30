"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** The odds tomorrow is a snow day, and how much is coming. */
export interface SnowDayChanceTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAlert"> {
  chancePct?: number;
  expectedCm?: number;
  dayLabel?: string;
  onAlert?: (on: boolean) => void;
}

export const SnowDayChanceTile = React.forwardRef<HTMLDivElement, SnowDayChanceTileProps>(
  function SnowDayChanceTile(
    {
      className,
      chancePct = 70,
      expectedCm = 8,
      dayLabel = "Tomorrow",
      onAlert,
      ...props
    },
    ref
  ) {
    const [alert, setAlert] = React.useState(false);
    const verdict = chancePct >= 60 ? "Likely" : chancePct >= 30 ? "Possible" : "Unlikely";
    const verdictTone =
      chancePct >= 60
        ? "bg-primary/10 text-primary"
        : chancePct >= 30
          ? "bg-warning/10 text-warning"
          : "bg-muted text-muted-foreground";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Snow day {dayLabel.toLowerCase()}?</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", verdictTone)}>
            {verdict}
          </span>
        </div>
        <p className="mt-2 text-3xl font-semibold tabular-nums text-foreground">
          {chancePct}
          <span className="text-base font-normal text-muted-foreground">%</span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {expectedCm} cm expected, starting after midnight.
        </p>
        <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted">
          <span
            className="block h-full rounded-full bg-primary"
            style={{ width: `${Math.min(100, Math.max(0, chancePct))}%` }}
          />
        </span>
        <button
          type="button"
          aria-pressed={alert}
          onClick={() => {
            setAlert(!alert);
            onAlert?.(!alert);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            alert
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          <BellIcon className="h-3 w-3" /> {alert ? "6 AM alert on" : "Alert me at 6 AM"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {alert ? "You will know before the alarm rings." : "No early alert set."}
        </p>
      </div>
    );
  }
);

export default SnowDayChanceTile;
