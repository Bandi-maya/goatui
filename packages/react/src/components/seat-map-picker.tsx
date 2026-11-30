"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SeatInfo {
  /** Stable id, e.g. "A4". */
  id: string;
  state?: "available" | "sold" | "held";
  /** Price tier label, e.g. "Premium". */
  tier?: string;
}

export interface SeatRow {
  /** Row label, e.g. "A". */
  row: string;
  seats: (SeatInfo | null)[]; // null renders an aisle gap
}

export interface SeatMapPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSelect"> {
  rows?: SeatRow[];
  stageLabel?: string;
  selected?: string[];
  defaultSelected?: string[];
  onChange?: (seatIds: string[]) => void;
  max?: number;
}

/** Venue seat map: stage banner, labelled rows with aisle gaps, sold/held states and a selection summary. Distinct from SeatGrid (flat checkbox grid). */
export const SeatMapPicker = React.forwardRef<HTMLDivElement, SeatMapPickerProps>(function SeatMapPicker(
  { className, rows = [], stageLabel = "Stage", selected, defaultSelected = [], onChange, max, ...props }, ref
) {
  const isControlled = selected !== undefined;
  const [inner, setInner] = React.useState<string[]>(defaultSelected);
  const sel = isControlled ? selected! : inner;
  const limit = max ?? Infinity;

  const toggle = (seat: SeatInfo) => {
    if (seat.state === "sold" || seat.state === "held") return;
    const on = sel.includes(seat.id);
    if (!on && sel.length >= limit) return;
    const next = on ? sel.filter((x) => x !== seat.id) : [...sel, seat.id];
    if (!isControlled) setInner(next);
    onChange?.(next);
  };

  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto w-2/3 rounded-t-full border border-b-0 border-border py-2 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">{stageLabel}</div>
      <div className="mt-4 space-y-1.5 overflow-x-auto pb-1" role="group" aria-label="Seats">
        {rows.map((row) => (
          <div key={row.row} className="flex items-center gap-1.5">
            <span className="w-5 shrink-0 text-center text-xs font-semibold text-muted-foreground">{row.row}</span>
            {row.seats.map((seat, i) => seat == null ? (
              <span key={`gap-${i}`} aria-hidden className="w-6 shrink-0" />
            ) : (
              <button
                key={seat.id}
                type="button"
                aria-label={`Seat ${seat.id}${seat.state === "sold" ? " sold" : seat.state === "held" ? " held" : ""}`}
                aria-pressed={sel.includes(seat.id)}
                disabled={seat.state === "sold" || seat.state === "held"}
                onClick={() => toggle(seat)}
                className={cn(
                  "size-6 shrink-0 rounded-t-md text-[9px] font-semibold tabular-nums transition-colors",
                  FOCUS_RING,
                  seat.state === "sold" && "cursor-not-allowed bg-muted text-muted-foreground/40",
                  seat.state === "held" && "cursor-not-allowed bg-warning/20 text-warning/60",
                  (!seat.state || seat.state === "available") && !sel.includes(seat.id) && "bg-muted text-muted-foreground hover:bg-primary/30 hover:text-foreground",
                  sel.includes(seat.id) && "bg-primary text-primary-foreground"
                )}
              >
                {seat.id.replace(row.row, "")}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <ul className="flex gap-3 text-xs text-muted-foreground">
          <li className="flex items-center gap-1"><span aria-hidden className="size-2.5 rounded-sm bg-muted" /> Available</li>
          <li className="flex items-center gap-1"><span aria-hidden className="size-2.5 rounded-sm bg-primary" /> Selected</li>
          <li className="flex items-center gap-1"><span aria-hidden className="size-2.5 rounded-sm bg-muted opacity-50" /> Sold</li>
        </ul>
        <p aria-live="polite" className="text-xs tabular-nums text-muted-foreground">
          {sel.length > 0 ? <span className="font-semibold text-foreground">{sel.join(", ")}</span> : "No seats selected"}
          {max != null && ` · max ${max}`}
        </p>
      </div>
    </div>
  );
});
