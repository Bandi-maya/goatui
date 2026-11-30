"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type SeatSelectionState = "unselected" | "selected" | "confirmed";

export interface SeatSelectionStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  passenger?: string;
  seat?: string;
  state?: SeatSelectionState;
  onChoose?: () => void;
}

const LABEL: Record<SeatSelectionState, string> = { unselected: "No seat yet", selected: "Seat held", confirmed: "Confirmed" };
const TONE: Record<SeatSelectionState, string> = {
  unselected: "border-warning/40 bg-warning/10 text-warning",
  selected: "border-primary/40 bg-primary/10 text-primary",
  confirmed: "border-success/40 bg-success/10 text-success",
};

/** Seat selection status row: a passenger, their seat if any and whether it is held or confirmed. */
export const SeatSelectionStatusRow = React.forwardRef<HTMLDivElement, SeatSelectionStatusRowProps>(function SeatSelectionStatusRow(
  { className, passenger = "Meera Rao", seat = "14A, window", state = "selected", onChoose, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{passenger}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{state === "unselected" ? "Choose a seat before check in closes" : seat}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
      {state === "unselected" ? <button type="button" onClick={onChoose} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Choose</button> : null}
    </div>
  );
});
