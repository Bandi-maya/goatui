"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Every night ends at the commissary: check in, clean, restock. */
export interface CommissaryCheckInRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  kitchenName?: string;
  deadlineLabel?: string;
  onChange?: (checkedIn: boolean) => void;
}

export const CommissaryCheckInRow = React.forwardRef<HTMLDivElement, CommissaryCheckInRowProps>(
  function CommissaryCheckInRow(
    {
      className,
      kitchenName = "Sample Commissary Kitchen",
      deadlineLabel = "by 6 PM",
      onChange,
      ...props
    },
    ref
  ) {
    const [checkedIn, setCheckedIn] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{kitchenName}</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs",
              checkedIn ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {checkedIn ? "Checked in" : "Not yet"}
          </span>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          Truck back {deadlineLabel} for cleaning and restock.
        </p>
        <button
          type="button"
          onClick={() => {
            setCheckedIn(!checkedIn);
            onChange?.(!checkedIn);
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            checkedIn
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {checkedIn ? "Undo check-in" : "Check in the truck"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {checkedIn
            ? "Logged. The kitchen knows the bay is occupied."
            : "Missing the window twice costs the spot."}
        </p>
      </div>
    );
  }
);

export default CommissaryCheckInRow;
