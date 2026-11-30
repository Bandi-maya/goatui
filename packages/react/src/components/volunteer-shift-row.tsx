"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VolunteerShiftRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Role name. */
  role: string;
  /** Shift time text. */
  time: string;
  /** Spots left before this volunteer signs up. */
  spotsLeft: number;
  /** Controlled signed up state. */
  signedUp?: boolean;
  /** Initial signed up state when uncontrolled. */
  defaultSignedUp?: boolean;
  /** Called when the state changes. */
  onSignedUpChange?: (signedUp: boolean) => void;
}

/** A volunteer shift row. Role and time, spots left in words (2 spots left, Shift full), a state in words (You are signed up) and a Sign up or Withdraw button. A full shift has no sign up button. Controlled or uncontrolled. */
const VolunteerShiftRow = React.forwardRef<HTMLDivElement, VolunteerShiftRowProps>(({ role, time, spotsLeft, signedUp, defaultSignedUp = false, onSignedUpChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSignedUp);
  const on = signedUp ?? inner;
  const flip = () => { const n = !on; if (signedUp === undefined) setInner(n); onSignedUpChange?.(n); };
  const full = !on && spotsLeft <= 0;
  const word = on ? "You are signed up" : full ? "Shift full" : `${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-success" : full ? "border-border" : "border-primary", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{role}</p><p className="text-xs text-muted-foreground">{time}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p></div>
      {!full && <button type="button" aria-pressed={on} onClick={flip} className={on ? "min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" : "min-h-10 shrink-0 rounded-md border-2 border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"}>{on ? "Withdraw" : "Sign up"}</button>}
    </div>
  );
});
VolunteerShiftRow.displayName = "VolunteerShiftRow";

export { VolunteerShiftRow };
