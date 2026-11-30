"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Arrived early: get a text the moment your room is ready. */
export interface RoomReadyNotifyRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onNotify"> {
  readyEstimateLabel?: string;
  onNotify?: (notify: boolean) => void;
}

export const RoomReadyNotifyRow = React.forwardRef<HTMLDivElement, RoomReadyNotifyRowProps>(
  function RoomReadyNotifyRow(
    {
      className,
      readyEstimateLabel = "around 1:30 PM",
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
        <p className="text-sm font-medium text-foreground">Room not ready yet</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Housekeeping estimates {readyEstimateLabel}. Bags can stay at the desk.
        </p>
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
          <BellIcon className="h-3 w-3" /> {notify ? "Text on" : "Text me when ready"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {notify ? "A text lands the moment housekeeping signs off." : "No text set."}
        </p>
      </div>
    );
  }
);

export default RoomReadyNotifyRow;
