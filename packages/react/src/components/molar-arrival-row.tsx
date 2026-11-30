"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MolarArrivalState = "booked" | "arrived" | "seated";

export interface MolarArrivalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Patient as written. */
  patient: string;
  /** Booked, arrived or seated, set by the front desk. */
  state: MolarArrivalState;
  /** Appointment time as written. */
  time: string;
  /** Arrival time as written. */
  arrivedAt?: string;
  /** Time seated as written. */
  seatedAt?: string;
  /** Called when Mark arrived is pressed while booked. */
  onArrive?: () => void;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A reception arrival row. The patient and appointment time, the state in words (Booked, Arrived 08:55, In the chair at 09:05) with a tick once arrived, a solid frame once seated and a Mark arrived button while booked. States and times come from the front desk as props, nothing is recorded here. */
const MolarArrivalRow = React.forwardRef<HTMLDivElement, MolarArrivalRowProps>(({ patient, state, time, arrivedAt, seatedAt, onArrive, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[state === "booked" ? "plain" : "success"], state === "booked" && "border-dashed", className)} {...props}>
    <div className="flex items-center justify-between gap-2">
      <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{patient}</p><p className="text-xs text-muted-foreground">Appointment {time}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state !== "booked" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{state === "booked" ? "Booked" : state === "arrived" ? `Arrived${arrivedAt ? ` ${arrivedAt}` : ""}` : `In the chair${seatedAt ? ` at ${seatedAt}` : ""}`}</p></div>
      {state === "booked" && onArrive && <button type="button" onClick={onArrive} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Mark arrived</button>}
    </div>
  </div>
));
MolarArrivalRow.displayName = "MolarArrivalRow";

export { MolarArrivalRow };
