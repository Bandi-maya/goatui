"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FittingStatus = "booked" | "arrived" | "done";

export interface AlterationFittingSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Customer name. */
  customer: string;
  /** Slot time text. */
  time: string;
  /** Garment being fitted. */
  garment: string;
  /** Slot length in minutes. */
  minutes: number;
  /** Status of the slot. */
  status: FittingStatus;
  /** Called when Mark arrived is pressed. Shows only while booked. */
  onArrive?: () => void;
}

const FIT: Record<FittingStatus, { word: string; frame: string }> = {
  booked: { word: "Booked", frame: "border-border" },
  arrived: { word: "Arrived", frame: "border-primary" },
  done: { word: "Fitting done", frame: "border-success" },
};

/** An alteration fitting appointment slot row. Customer, time, garment and length, the status in words (Booked, Arrived, Fitting done) with a frame from the plain, primary and success tokens, and a Mark arrived button while booked. */
const AlterationFittingSlotRow = React.forwardRef<HTMLDivElement, AlterationFittingSlotRowProps>(({ customer, time, garment, minutes, status, onArrive, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", FIT[status].frame, className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{time}, {customer}</p><p className="text-xs text-muted-foreground">{garment}, {minutes} min</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{status === "done" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{FIT[status].word}</p></div>
    {status === "booked" && onArrive && <button type="button" onClick={onArrive} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Mark arrived</button>}
  </div>
));
AlterationFittingSlotRow.displayName = "AlterationFittingSlotRow";

export { AlterationFittingSlotRow };
