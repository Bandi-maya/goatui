"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Landing after midnight: hold the room so it is not given away. */
export interface LateArrivalHoldRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onHold"> {
  arrivalLabel?: string;
  onHold?: () => void;
}

export const LateArrivalHoldRow = React.forwardRef<HTMLDivElement, LateArrivalHoldRowProps>(
  function LateArrivalHoldRow(
    { className, arrivalLabel = "around 1:30 AM", onHold, ...props },
    ref
  ) {
    const [held, setHeld] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          held ? "border-success/50" : "border-warning/50",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Arriving late</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              held ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {held ? "Room held" : "Action needed"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Check-in closes at midnight and you land {arrivalLabel}. Unconfirmed rooms
          can be released after 11 PM.
        </p>
        {!held ? (
          <button
            type="button"
            onClick={() => {
              setHeld(true);
              onHold?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Hold my room
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Held. The night desk expects you {arrivalLabel}.
          </p>
        )}
      </div>
    );
  }
);

export default LateArrivalHoldRow;
