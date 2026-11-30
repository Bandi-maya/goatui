"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Sleep at anchor: the alarm wakes you if the boat drags. */
export interface AnchorWatchAlarmRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  radiusLabel?: string;
  onChange?: (armed: boolean) => void;
}

export const AnchorWatchAlarmRow = React.forwardRef<HTMLDivElement, AnchorWatchAlarmRowProps>(
  function AnchorWatchAlarmRow(
    { className, radiusLabel = "30 m circle", onChange, ...props },
    ref
  ) {
    const [armed, setArmed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Anchor watch</p>
          <button
            type="button"
            role="switch"
            aria-checked={armed}
            aria-label="Anchor watch alarm"
            onClick={() => {
              setArmed(!armed);
              onChange?.(!armed);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              armed ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                armed && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          {armed ? `Armed on a ${radiusLabel}.` : `Off. Set a ${radiusLabel} before you sleep.`}
        </p>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {armed
            ? "Loud alarm if the boat leaves the circle."
            : "Swing room plus a little more is the right radius."}
        </p>
      </div>
    );
  }
);

export default AnchorWatchAlarmRow;
