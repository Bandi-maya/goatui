"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, pillButton, useControllable } from "../lib/np-utils";

export interface VolunteerShiftCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  title: string;
  when: string;
  location?: string;
  /** Open spots, not counting you. */
  spotsLeft: number;
  signedUp?: boolean;
  defaultSignedUp?: boolean;
  onSignedUpChange?: (signedUp: boolean) => void;
}

/** A volunteer shift with a sign up toggle. A full shift cannot be joined but can still be left. */
const VolunteerShiftCard = React.forwardRef<HTMLDivElement, VolunteerShiftCardProps>(({ title, when, location, spotsLeft, signedUp, defaultSignedUp = false, onSignedUpChange, className, ...props }, ref) => {
  const [on, setOn] = useControllable(signedUp, defaultSignedUp, onSignedUpChange);
  const full = spotsLeft <= 0 && !on;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
      <strong className="block text-sm">{title}</strong>
      <span className="text-xs text-muted-foreground">{when}{location ? ` · ${location}` : ""}</span>
      <p className={cn("mt-2 text-xs font-semibold", full ? "text-destructive" : "text-muted-foreground")}>{full ? "Shift full" : spotsLeft === 1 ? "1 spot left" : `${spotsLeft} spots left`}</p>
      <button type="button" aria-pressed={on} disabled={full} onClick={() => setOn(!on)} className={cn(pillButton, "mt-3 w-full disabled:opacity-50", on ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground")}>{on ? "You are signed up. Cancel" : "Sign up"}</button>
    </div>
  );
});
VolunteerShiftCard.displayName = "VolunteerShiftCard";

export { VolunteerShiftCard };
