"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryBoardingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Check in cutoff text, for example 45 min before departure, 13:45. */
  checkInCloses: string;
  /** Boarding cutoff text for foot passengers. */
  footCloses: string;
  /** Boarding cutoff text for vehicles. */
  vehicleCloses?: string;
  /** Lane or gate text, for example Lane 6. */
  lane?: string;
  /** Controlled checked in state. */
  checkedIn?: boolean;
  /** Initial checked in state when uncontrolled. */
  defaultCheckedIn?: boolean;
  /** Called when the check in state changes. */
  onCheckedInChange?: (checkedIn: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A boarding and check in cutoff row. A list of cutoffs (check in, foot passengers, vehicles) as text from the operator and a switch for Checked in. Written out as Checked in, check in closed at 13:45 or Not checked in, check in closes 13:45. Cutoffs are props, no clock is read. */
const FerryBoardingRow = React.forwardRef<HTMLDivElement, FerryBoardingRowProps>(({ checkInCloses, footCloses, vehicleCloses, lane, checkedIn, defaultCheckedIn = false, onCheckedInChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(checkedIn, defaultCheckedIn, onCheckedInChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", on ? "border-success" : "border-border", className)} {...props}>
      <dl className="flex flex-col gap-0.5 text-xs"><div className="flex justify-between gap-3"><dt className="text-muted-foreground">Check in closes</dt><dd className="break-words text-right font-semibold text-foreground">{checkInCloses}</dd></div><div className="flex justify-between gap-3"><dt className="text-muted-foreground">Foot passengers board by</dt><dd className="break-words text-right font-semibold text-foreground">{footCloses}</dd></div>{vehicleCloses && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Vehicles board by</dt><dd className="break-words text-right font-semibold text-foreground">{vehicleCloses}</dd></div>}{lane && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Lane or gate</dt><dd className="font-semibold text-foreground">{lane}</dd></div>}</dl>
      <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 mt-2", on ? "border-success" : "border-border")}>
        <span className="text-sm font-semibold text-foreground">Checked in</span>
        <span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Checked in" : `Not checked in, closes ${checkInCloses}`}</span>
      </button>
    </div>
  );
});
FerryBoardingRow.displayName = "FerryBoardingRow";

export { FerryBoardingRow };
