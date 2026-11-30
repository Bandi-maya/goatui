"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Your boarding group and when it gets called. */
export interface BoardingGroupChipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onNotify"> {
  group?: string;
  callLabel?: string;
  onNotify?: (notify: boolean) => void;
}

export const BoardingGroupChip = React.forwardRef<HTMLDivElement, BoardingGroupChipProps>(
  function BoardingGroupChip(
    { className, group = "C", callLabel = "in about 20 min", onNotify, ...props },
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
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Boarding group</p>
          <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">
            {group}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          Groups A and B board first; your call comes {callLabel}.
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
          <BellIcon className="h-3 w-3" /> {notify ? "Ping on" : "Ping me at my call"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {notify ? `A ping lands when group ${group} is called.` : "No ping set."}
        </p>
      </div>
    );
  }
);

export default BoardingGroupChip;
