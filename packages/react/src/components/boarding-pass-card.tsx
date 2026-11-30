"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BoardingPassCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  passengerName?: string;
  flightNumber?: string;
  fromCode?: string;
  toCode?: string;
  /** Preformatted, e.g. "Mon 14 Dec, 06:20". */
  dateLine?: string;
  seat?: string;
  boardingGroup?: string;
  gate?: string;
  /** Preformatted, e.g. "Boards 05:50". */
  boardsAt?: string;
  reference?: string;
}

/** Boarding pass card: route, seat, group, gate and a decorative scannable code. */
export const BoardingPassCard = React.forwardRef<HTMLDivElement, BoardingPassCardProps>(function BoardingPassCard(
  { className, passengerName, flightNumber, fromCode, toCode, dateLine, seat, boardingGroup, gate, boardsAt, reference, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between bg-primary p-4 text-primary-foreground">
        <div>
          <p className="text-2xl font-bold tabular-nums">{fromCode} → {toCode}</p>
          <p className="text-xs opacity-90 tabular-nums">{flightNumber}{dateLine && ` · ${dateLine}`}</p>
        </div>
        <span aria-hidden className="text-2xl">✈</span>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4 text-sm">
        <div><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Passenger</p><p className="font-medium text-foreground break-words">{passengerName}</p></div>
        <div><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Seat</p><p className="font-bold tabular-nums text-foreground">{seat}</p></div>
        <div><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Group</p><p className="font-bold tabular-nums text-foreground">{boardingGroup}</p></div>
        <div><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Gate</p><p className="font-medium tabular-nums text-foreground">{gate}</p></div>
        <div className="col-span-2"><p className="text-[10px] uppercase tracking-wide text-muted-foreground">Boarding</p><p className="font-medium tabular-nums text-foreground">{boardsAt}</p></div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-dashed border-border p-4">
        <svg viewBox="0 0 40 40" aria-hidden className="size-16 text-foreground">
          {Array.from({ length: 25 }, (_, i) => ((i * 1103) % 5 < 2 ? (
            <rect key={i} x={(i % 5) * 8} y={Math.floor(i / 5) * 8} width="7" height="7" fill="currentColor" />
          ) : null))}
        </svg>
        <p className="font-mono text-xs tabular-nums text-muted-foreground">{reference}</p>
      </div>
    </div>
  );
});
