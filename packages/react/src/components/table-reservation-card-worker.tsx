"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type ReservationStatusWorker = "confirmed" | "pending" | "waitlisted" | "cancelled";

const STATUS_STYLES: Record<ReservationStatusWorker, string> = {
  confirmed: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  waitlisted: "bg-muted text-muted-foreground",
  cancelled: "bg-destructive/10 text-destructive",
};

export interface TableReservationCardPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  restaurant?: string;
  /** e.g. "Sat 6 Dec · 7:30 PM". */
  when?: string;
  partySize?: number;
  /** e.g. "Patio" or "Window". */
  area?: string;
  status?: ReservationStatusWorker;
  onModify?: () => void;
  onCancel?: () => void;
}

/** Table reservation card: restaurant, slot, party and status with modify / cancel actions. */
export const TableReservationCardWorker = React.forwardRef<HTMLDivElement, TableReservationCardPropsWorker>(function TableReservationCardWorker(
  { className, restaurant, when, partySize, area, status = "confirmed", onModify, onCancel, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{restaurant}</p>
          <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
            {when}
            {partySize != null && ` · ${partySize} ${partySize === 1 ? "guest" : "guests"}`}
            {area && ` · ${area}`}
          </p>
        </div>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize", STATUS_STYLES[status])}>{status}</span>
      </div>
      {(onModify || onCancel) && (
        <div className="mt-3 flex gap-2">
          {onModify && (
            <button type="button" onClick={onModify} className={cn("rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
              Modify
            </button>
          )}
          {onCancel && (
            <button type="button" onClick={onCancel} className={cn("rounded-full px-3 py-1 text-xs font-medium text-destructive transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
              Cancel
            </button>
          )}
        </div>
      )}
    </div>
  );
});
