"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "./trust-icons";

export interface CheckInConfirmationProps extends React.HTMLAttributes<HTMLElement> {
  name: string;
  /** Appointment line, such as "Dental cleaning, 10:30 AM". */
  appointment: string;
  /** Confirmation code shown large for staff. */
  code: string;
  /** Short instructions under the code. */
  instructions?: string;
  /** Called when "Check in" is pressed. */
  onCheckIn?: () => void;
}

/** A check-in flow in one card. Pressing Check in turns it into a confirmation with a check mark and a large code for staff to read. */
const CheckInConfirmation = React.forwardRef<HTMLElement, CheckInConfirmationProps>(({ name, appointment, code, instructions = "Show this code at the front desk.", onCheckIn, className, ...props }, ref) => {
  const [done, setDone] = React.useState(false);
  return (
    <section ref={ref} aria-label="Check in" className={cn("w-80 max-w-full rounded-2xl border border-border bg-card p-4 text-center", className)} {...props}>
      {done ? (
        <div role="status"><span aria-hidden className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-7 w-7" /></span>
          <h3 className="m-0 mt-3 text-base font-semibold text-foreground">You are checked in, {name}</h3>
          <p className="m-0 mt-1 text-sm text-muted-foreground">{instructions}</p>
          <p aria-label={"Code " + code.split("").join(" ")} className="m-0 mt-3 rounded-2xl bg-muted py-3 font-mono text-3xl font-semibold tracking-[0.3em] text-foreground">{code}</p></div>
      ) : (<><h3 className="m-0 text-base font-semibold text-foreground">Ready for your visit, {name}?</h3><p className="m-0 mt-1 text-sm text-muted-foreground">{appointment}</p>
        <button type="button" onClick={() => { setDone(true); onCheckIn?.(); }} className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Check in</button></>)}
    </section>
  );
});
CheckInConfirmation.displayName = "CheckInConfirmation";

export { CheckInConfirmation };
