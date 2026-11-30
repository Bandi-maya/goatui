"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The lift you need is out: know before you get there. */
export interface LiftStatusRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onNotify"> {
  stationLabel?: string;
  liftLabel?: string;
  etaLabel?: string;
  onNotify?: () => void;
}

export const LiftStatusRow = React.forwardRef<HTMLDivElement, LiftStatusRowProps>(
  function LiftStatusRow(
    {
      className,
      stationLabel = "Sample Street station",
      liftLabel = "Platform 2 lift",
      etaLabel = "engineer on site by 4 PM",
      onNotify,
      ...props
    },
    ref
  ) {
    const [notify, setNotify] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{liftLabel}</p>
          <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-medium text-destructive">
            Out of service
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{stationLabel}, {etaLabel}.</p>
        <button
          type="button"
          aria-pressed={notify}
          onClick={() => {
            setNotify(!notify);
            if (!notify) onNotify?.();
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            notify
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {notify ? "Notification on" : "Notify when fixed"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {notify
            ? "You will hear the moment it is back."
            : "Step-free alternative: Sample Road, one stop back."}
        </p>
      </div>
    );
  }
);

export default LiftStatusRow;
