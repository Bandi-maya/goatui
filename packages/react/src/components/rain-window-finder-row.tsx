"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon, ClockIcon } from "../lib/icons";

/** The next dry window today, so you know when to head out. */
export interface RainWindowFinderRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onNotify"> {
  windowLabel?: string;
  resumeLabel?: string;
  onNotify?: (notify: boolean) => void;
}

export const RainWindowFinderRow = React.forwardRef<HTMLDivElement, RainWindowFinderRowProps>(
  function RainWindowFinderRow(
    {
      className,
      windowLabel = "2:00-5:30 PM",
      resumeLabel = "Rain resumes around 6 PM",
      onNotify,
      ...props
    },
    ref
  ) {
    const [notify, setNotify] = React.useState(false);
    const startLabel = windowLabel.split("-")[0];

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Next dry window</p>
        <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold tabular-nums text-foreground">
          <ClockIcon className="h-4 w-4 text-primary" /> {windowLabel}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{resumeLabel}</p>
        <button
          type="button"
          aria-pressed={notify}
          onClick={() => {
            setNotify(!notify);
            onNotify?.(!notify);
          }}
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium",
            notify
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-transparent text-foreground"
          )}
        >
          <BellIcon className="h-3 w-3" /> {notify ? "Notify on" : "Notify me"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {notify ? `A ping lands at ${startLabel} when the dry spell starts.` : "No reminder set."}
        </p>
      </div>
    );
  }
);

export default RainWindowFinderRow;
