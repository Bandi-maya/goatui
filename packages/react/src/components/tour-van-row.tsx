"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TourVanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Seats left in the support van for the day. Supplied by the parent. */
  seatsLeft: number;
  /** Where and when the van meets riders, as text. */
  meets?: string;
  /** Day label, for example Day 3. */
  day: string;
  /** Controlled ride in van state. */
  ride?: boolean;
  /** Initial ride in van state when uncontrolled. */
  defaultRide?: boolean;
  /** Called when the choice changes. */
  onRideChange?: (ride: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A support van row. A switch to reserve a van seat for a day, the seats left in words (3 seats left, Only 1 seat left, No seats left) and where the van meets riders. Disabled when none are left. The seats count is a prop. */
const TourVanRow = React.forwardRef<HTMLDivElement, TourVanRowProps>(({ seatsLeft, meets, day, ride, defaultRide = false, onRideChange, className, ...props }, ref) => {
  const [on0, flip] = useSwitch(ride, defaultRide, onRideChange);
  const none = seatsLeft <= 0 && !on0;
  const on = on0;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} disabled={none} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : none ? "border-dashed border-border" : "border-border")}>
        <span><span className="block text-sm font-semibold text-foreground">Support van, {day}</span>{meets && <span className="block break-words text-xs text-muted-foreground">{meets}</span>}<span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Van seat reserved" : none ? "No seats left" : seatsLeft === 1 ? "Only 1 seat left" : `${seatsLeft} seats left`}</span></span>
      </button>
    </div>
  );
});
TourVanRow.displayName = "TourVanRow";

export { TourVanRow };
