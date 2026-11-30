"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MiniSeat {
  id: string;
  state?: "available" | "occupied" | "exit" | "extra-legroom";
}

export interface SeatMapMiniProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Row numbers shown. */
  rows?: number[];
  /** Seat letters per side, e.g. ["A","B","C"] and ["D","E","F"]. */
  leftLetters?: string[];
  rightLetters?: string[];
  /** id (e.g. "12A") -> state override. */
  seats?: Record<string, MiniSeat["state"]>;
  value?: string;
  defaultValue?: string;
  onChange?: (seatId: string) => void;
}

/** Compact aircraft seat map for pick-a-seat flows. A single-seat picker, unlike the venue SeatMapPicker. */
export const SeatMapMini = React.forwardRef<HTMLDivElement, SeatMapMiniProps>(function SeatMapMini(
  { className, rows = [], leftLetters = ["A", "B", "C"], rightLetters = ["D", "E", "F"], seats = {}, value, defaultValue, onChange, ...props }, ref
) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const sel = isControlled ? value : inner;

  const pick = (id: string, state?: MiniSeat["state"]) => {
    if (state === "occupied") return;
    if (!isControlled) setInner(id);
    onChange?.(id);
  };

  const seatBtn = (id: string) => {
    const state = seats[id] ?? "available";
    const on = sel === id;
    return (
      <button
        key={id}
        type="button"
        aria-label={`Seat ${id}${state === "occupied" ? " occupied" : state === "exit" ? " exit row" : state === "extra-legroom" ? " extra legroom" : ""}`}
        aria-pressed={on}
        disabled={state === "occupied"}
        onClick={() => pick(id, state)}
        className={cn(
          "size-6 rounded-t-md text-[8px] font-bold transition-colors",
          FOCUS_RING,
          state === "occupied" && "cursor-not-allowed bg-muted text-muted-foreground/40",
          state === "available" && !on && "bg-muted text-muted-foreground hover:bg-primary/30 hover:text-foreground",
          state === "exit" && !on && "bg-warning/20 text-warning hover:bg-warning/40",
          state === "extra-legroom" && !on && "bg-success/20 text-success hover:bg-success/40",
          on && "bg-primary text-primary-foreground"
        )}
      >
        {id.replace(/^\d+/, "")}
      </button>
    );
  };

  return (
    <div ref={ref} className={cn("w-fit", className)} {...props}>
      <div className="rounded-t-[3rem] border border-b-0 border-border px-4 pb-2 pt-6" role="group" aria-label="Aircraft seats">
        {rows.map((row) => (
          <div key={row} className="mb-1 flex items-center gap-1">
            {leftLetters.map((l) => seatBtn(`${row}${l}`))}
            <span className="w-6 shrink-0 text-center text-[9px] tabular-nums text-muted-foreground">{row}</span>
            {rightLetters.map((l) => seatBtn(`${row}${l}`))}
          </div>
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap justify-center gap-3 text-[10px] text-muted-foreground">
        <li className="flex items-center gap-1"><span aria-hidden className="size-2.5 rounded-sm bg-muted" /> Available</li>
        <li className="flex items-center gap-1"><span aria-hidden className="size-2.5 rounded-sm bg-success/30" /> Extra legroom</li>
        <li className="flex items-center gap-1"><span aria-hidden className="size-2.5 rounded-sm bg-warning/30" /> Exit row</li>
        <li className="flex items-center gap-1"><span aria-hidden className="size-2.5 rounded-sm bg-muted opacity-50" /> Occupied</li>
      </ul>
    </div>
  );
});
