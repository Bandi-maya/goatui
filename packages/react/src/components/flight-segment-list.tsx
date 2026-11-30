"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FlightSegment {
  id: string;
  flightNumber?: string;
  fromCode: string;
  toCode: string;
  departTime?: string;
  arriveTime?: string;
  duration?: string;
  aircraft?: string;
}

export interface FlightSegmentListProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "title"> {
  title?: string;
  segments?: FlightSegment[];
  /** Layover note after each non-final segment, e.g. "2 h 15 m in DEL". */
  layovers?: Record<string, string>;
}

/** Multi-leg flight segments with layover markers between them. */
export const FlightSegmentList = React.forwardRef<HTMLDivElement, FlightSegmentListProps>(function FlightSegmentList(
  { className, title = "Flights", segments = [], layovers = {}, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-lg", className)}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      <ol className="space-y-2" {...props}>
        {segments.map((s, i) => (
          <React.Fragment key={s.id}>
            <li className="rounded-xl border border-border bg-card p-4 text-card-foreground">
              <div className="flex items-center gap-3">
                <div className="shrink-0 text-right">
                  <p className="text-base font-bold tabular-nums text-foreground">{s.departTime}</p>
                  <p className="text-xs font-medium text-muted-foreground">{s.fromCode}</p>
                </div>
                <div className="min-w-8 flex-1 text-center">
                  <p className="text-[10px] tabular-nums text-muted-foreground">{s.duration}</p>
                  <div aria-hidden className="relative my-1 h-px bg-border">
                    <span className="absolute -top-1 end-0 text-[8px] text-muted-foreground">✈</span>
                  </div>
                  <p className="truncate text-[10px] text-muted-foreground">{s.flightNumber}{s.aircraft && ` · ${s.aircraft}`}</p>
                </div>
                <div className="shrink-0">
                  <p className="text-base font-bold tabular-nums text-foreground">{s.arriveTime}</p>
                  <p className="text-xs font-medium text-muted-foreground">{s.toCode}</p>
                </div>
              </div>
            </li>
            {i < segments.length - 1 && layovers[s.id] && (
              <li aria-hidden className="ps-4 text-xs font-medium tabular-nums text-warning">⏱ Layover: {layovers[s.id]}</li>
            )}
          </React.Fragment>
        ))}
      </ol>
    </div>
  );
});
