"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FlightLegCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  airline?: string;
  flightNo?: string;
  fromCode: string;
  toCode: string;
  /** e.g. "06:20". */
  depart: string;
  /** e.g. "08:35". */
  arrive: string;
  /** e.g. "2h 15m". */
  duration?: string;
  /** Layover city; renders a chip. */
  layover?: string;
  date?: string;
}

/** Flight leg card: codes and times on a dashed route line with a layover chip. */
const FlightLegCard = React.forwardRef<HTMLElement, FlightLegCardProps>(
  ({ className, "aria-label": ariaLabel, airline, flightNo, fromCode, toCode, depart, arrive, duration, layover, date, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-2 text-xs text-muted-foreground">
            <p className="truncate">
              {airline}
              {airline && flightNo ? " · " : ""}
              {flightNo}
            </p>
            {date && <p className="shrink-0 tabular-nums">{date}</p>}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="shrink-0 text-center">
              <p className="text-xl font-semibold tabular-nums tracking-tight text-foreground">{fromCode}</p>
              <p className="text-xs tabular-nums text-muted-foreground">{depart}</p>
            </div>
            <div className="relative min-w-0 flex-1">
              <div aria-hidden className="border-t-2 border-dashed border-muted-foreground/30" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="absolute -top-2 right-0 text-muted-foreground">
                <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
              </svg>
              {duration && <p className="mt-1 text-center text-[10px] tabular-nums text-muted-foreground">{duration}</p>}
            </div>
            <div className="shrink-0 text-center">
              <p className="text-xl font-semibold tabular-nums tracking-tight text-foreground">{toCode}</p>
              <p className="text-xs tabular-nums text-muted-foreground">{arrive}</p>
            </div>
          </div>
          {layover && (
            <p className="mt-3 inline-flex rounded-full bg-warning/10 px-2.5 py-0.5 text-xs font-medium text-warning">
              Layover in {layover}
            </p>
          )}
        </div>
      </div>
    </section>
  )
);
FlightLegCard.displayName = "FlightLegCard";

export { FlightLegCard };
