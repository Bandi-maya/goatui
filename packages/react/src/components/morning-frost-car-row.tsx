"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Frost on the windscreen tomorrow: when to start the car so you leave on time. */
export interface MorningFrostCarRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRemind"> {
  lowTempC?: number;
  defrostLabel?: string;
  onRemind?: (on: boolean) => void;
}

export const MorningFrostCarRow = React.forwardRef<HTMLDivElement, MorningFrostCarRowProps>(
  function MorningFrostCarRow(
    {
      className,
      lowTempC = -2,
      defrostLabel = "start the car at 7:20 AM",
      onRemind,
      ...props
    },
    ref
  ) {
    const [remind, setRemind] = React.useState(false);
    const frost = lowTempC <= 0;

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
          <p className="text-sm font-medium text-foreground">Tomorrow morning</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium",
              frost ? "bg-primary/10 text-primary" : "bg-success/10 text-success"
            )}
          >
            {frost ? "Frost expected" : "No frost"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Low of {lowTempC} C overnight. {frost ? `Windscreen ices up; ${defrostLabel}.` : "The windscreen stays clear."}
        </p>
        {frost && (
          <>
            <button
              type="button"
              aria-pressed={remind}
              onClick={() => {
                setRemind(!remind);
                onRemind?.(!remind);
              }}
              className={cn(
                "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
                remind
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-transparent text-foreground"
              )}
            >
              <BellIcon className="h-3 w-3" /> {remind ? "Reminder on" : "Remind me at 7:15 AM"}
            </button>
            <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
              {remind ? "Reminder set for 7:15 AM, ten minutes to defrost." : "No reminder set."}
            </p>
          </>
        )}
      </div>
    );
  }
);

export default MorningFrostCarRow;
