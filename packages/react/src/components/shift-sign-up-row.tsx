"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ShiftSignUpRowProps extends Base {
  role: string;
  /** Shift time text, for example "Sat 9 am to 1 pm". */
  time: string;
  /** Spots still open. */
  spotsLeft: number;
  /** True when this volunteer holds a spot. */
  signedUp: boolean;
  onSignUp?: () => void;
}

/** Shift sign-up row. Says Signed up, Full or N spots left. */
export const ShiftSignUpRow = React.forwardRef<HTMLDivElement, ShiftSignUpRowProps>(({ role, time, spotsLeft, signedUp, onSignUp, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? role}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{time}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", signedUp ? "bg-success/15" : spotsLeft > 0 ? "bg-primary/10" : "bg-muted")}>{signedUp ? "Signed up" : spotsLeft > 0 ? `${spotsLeft} ${spotsLeft === 1 ? "spot" : "spots"} left` : "Full"}</span>
      {onSignUp && !signedUp && spotsLeft > 0 && <button type="button" onClick={onSignUp} aria-label={`Sign up for ${role}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Sign up</button>}
    </div>
  );
});
ShiftSignUpRow.displayName = "ShiftSignUpRow";
