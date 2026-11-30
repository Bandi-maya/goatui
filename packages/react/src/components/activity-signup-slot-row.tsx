"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** After-school club sign-up: day, time and how many spots are left. */
export interface ActivitySignupSlotRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  activityName?: string;
  dayTimeLabel?: string;
  spotsLeft?: number;
  onChange?: (signedUp: boolean) => void;
}

export const ActivitySignupSlotRow = React.forwardRef<HTMLDivElement, ActivitySignupSlotRowProps>(
  function ActivitySignupSlotRow(
    {
      className,
      activityName = "Junior chess club",
      dayTimeLabel = "Tuesdays 3:30 to 4:30 PM",
      spotsLeft = 4,
      onChange,
      ...props
    },
    ref
  ) {
    const [signedUp, setSignedUp] = React.useState(false);
    const left = signedUp ? spotsLeft - 1 : spotsLeft;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">{activityName}</p>
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{dayTimeLabel}</p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs tabular-nums",
              left > 0
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive"
            )}
          >
            {left > 0 ? `${left} ${left === 1 ? "spot" : "spots"} left` : "Full"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setSignedUp(!signedUp);
            onChange?.(!signedUp);
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            signedUp
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {signedUp ? "Leave the club" : "Sign up"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {signedUp
            ? "Signed up. The club leader gets your pickup plan."
            : "Free to join; pickup moves to 4:30 on club days."}
        </p>
      </div>
    );
  }
);

export default ActivitySignupSlotRow;
