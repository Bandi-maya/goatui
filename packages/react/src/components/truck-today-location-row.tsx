"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Where the truck is parked today and until when. */
export interface TruckTodayLocationRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShare"> {
  spotLabel?: string;
  hoursLabel?: string;
  noteLabel?: string;
  onShare?: () => void;
}

export const TruckTodayLocationRow = React.forwardRef<HTMLDivElement, TruckTodayLocationRowProps>(
  function TruckTodayLocationRow(
    {
      className,
      spotLabel = "Sample Square, by the fountain",
      hoursLabel = "11:30 AM to 2:00 PM",
      noteLabel = "Cash and cards, lunch menu only",
      onShare,
      ...props
    },
    ref
  ) {
    const [shared, setShared] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{spotLabel}</p>
          <span className="shrink-0 rounded-full bg-success/10 px-2 py-0.5 text-xs text-success">
            Open today
          </span>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">{hoursLabel}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{noteLabel}</p>
        <button
          type="button"
          onClick={() => {
            setShared(true);
            onShare?.();
          }}
          disabled={shared}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {shared ? "Link copied" : "Copy directions link"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {shared ? "Paste it anywhere; it opens straight to the pin." : "Regulars check here first."}
        </p>
      </div>
    );
  }
);

export default TruckTodayLocationRow;
