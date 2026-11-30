"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface FlightResultRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  airline?: string;
  flightNumber?: string;
  /** Preformatted, e.g. "06:20". */
  departTime?: string;
  departCode?: string;
  arriveTime?: string;
  arriveCode?: string;
  /** Preformatted, e.g. "2 h 10 m". */
  duration?: string;
  /** e.g. "Non-stop" or "1 stop via DEL". */
  stops?: string;
  /** Preformatted, e.g. "₹5,240". */
  price?: string;
  fareNote?: string;
  onSelect?: () => void;
  selected?: boolean;
}

/** Flight result row: times, route, duration, stops and price, selectable. */
export const FlightResultRow = React.forwardRef<HTMLDivElement, FlightResultRowProps>(function FlightResultRow(
  { className, airline, flightNumber, departTime, departCode, arriveTime, arriveCode, duration, stops, price, fareNote, onSelect, selected = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-xl border bg-card p-4 text-card-foreground transition-colors", selected ? "border-primary/60 bg-primary/5" : "border-border", className)} {...props}>
      <div className="flex items-center gap-4">
        <div className="w-24 shrink-0">
          <p className="truncate text-sm font-semibold text-foreground">{airline}</p>
          {flightNumber && <p className="text-xs tabular-nums text-muted-foreground">{flightNumber}</p>}
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="shrink-0 text-right">
            <p className="text-base font-bold tabular-nums text-foreground">{departTime}</p>
            <p className="text-xs font-medium text-muted-foreground">{departCode}</p>
          </div>
          <div className="min-w-8 flex-1 text-center">
            <p className="text-[10px] tabular-nums text-muted-foreground">{duration}</p>
            <div aria-hidden className="relative my-1 h-px bg-border">
              <span className="absolute -top-[3px] end-0 size-[7px] rounded-full bg-muted-foreground" />
            </div>
            <p className={cn("truncate text-[10px]", stops === "Non-stop" ? "font-semibold text-success" : "text-muted-foreground")}>{stops}</p>
          </div>
          <div className="shrink-0">
            <p className="text-base font-bold tabular-nums text-foreground">{arriveTime}</p>
            <p className="text-xs font-medium text-muted-foreground">{arriveCode}</p>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-lg font-bold tabular-nums text-foreground">{price}</p>
          {fareNote && <p className="text-xs text-muted-foreground">{fareNote}</p>}
        </div>
        {onSelect && (
          <button type="button" onClick={onSelect} aria-pressed={selected} className={cn("min-h-9 shrink-0 rounded-lg px-4 text-sm font-semibold transition-colors", FOCUS_RING, selected ? "bg-primary text-primary-foreground" : "border border-border text-foreground hover:bg-muted")}>
            {selected ? "Selected" : "Select"}
          </button>
        )}
      </div>
    </div>
  );
});
