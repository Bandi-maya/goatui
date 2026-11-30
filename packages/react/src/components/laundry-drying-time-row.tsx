"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon, ClockIcon } from "../lib/icons";

/** How long a line of laundry takes to dry outside today. */
export interface LaundryDryingTimeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPing"> {
  hours?: number;
  tempC?: number;
  humidityPct?: number;
  breezeLabel?: string;
  onPing?: (on: boolean) => void;
}

export const LaundryDryingTimeRow = React.forwardRef<HTMLDivElement, LaundryDryingTimeRowProps>(
  function LaundryDryingTimeRow(
    {
      className,
      hours = 3,
      tempC = 24,
      humidityPct = 45,
      breezeLabel = "light breeze",
      onPing,
      ...props
    },
    ref
  ) {
    const [ping, setPing] = React.useState(false);
    const verdict = hours <= 3 ? "Line dry wins today" : hours <= 6 ? "Line dry, start early" : "Use the dryer";
    const verdictTone =
      hours <= 3
        ? "bg-success/10 text-success"
        : hours <= 6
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
          <p className="text-sm font-medium text-foreground">Laundry outside</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", verdictTone)}>
            {verdict}
          </span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold tabular-nums text-foreground">
          <ClockIcon className="h-4 w-4 text-primary" /> Dry in about {hours} h
        </p>
        <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Temp</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{tempC} C</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Humidity</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{humidityPct}%</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Air</dt>
            <dd className="text-sm font-semibold text-foreground">{breezeLabel}</dd>
          </div>
        </dl>
        <button
          type="button"
          aria-pressed={ping}
          onClick={() => {
            setPing(!ping);
            onPing?.(!ping);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            ping
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          <BellIcon className="h-3 w-3" /> {ping ? "Ping on" : "Ping when dry"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {ping ? `A ping lands in about ${hours} h.` : "No ping set."}
        </p>
      </div>
    );
  }
);

export default LaundryDryingTimeRow;
