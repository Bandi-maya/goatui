"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";

/** Where your bag comes out, and whether it is rolling yet. */
export interface BaggageClaimStatusRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onNotify"> {
  beltNumber?: number;
  status?: "waiting" | "unloading" | "delivered";
  flightLabel?: string;
  onNotify?: (notify: boolean) => void;
}

const STATUS_COPY: Record<"waiting" | "unloading" | "delivered", { label: string; tone: string }> = {
  waiting: { label: "Not started", tone: "bg-muted text-muted-foreground" },
  unloading: { label: "Unloading now", tone: "bg-primary/10 text-primary" },
  delivered: { label: "Bags on the belt", tone: "bg-success/10 text-success" },
};

export const BaggageClaimStatusRow = React.forwardRef<HTMLDivElement, BaggageClaimStatusRowProps>(
  function BaggageClaimStatusRow(
    {
      className,
      beltNumber = 4,
      status = "unloading",
      flightLabel = "sample flight 6E 204",
      onNotify,
      ...props
    },
    ref
  ) {
    const [notify, setNotify] = React.useState(false);
    const copy = STATUS_COPY[status];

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
          <p className="text-sm font-medium text-foreground">Baggage claim</p>
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", copy.tone)}>
            {copy.label}
          </span>
        </div>
        <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">Belt {beltNumber}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Bags from {flightLabel} come out here.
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
          <BellIcon className="h-3 w-3" /> {notify ? "Ping on" : "Ping me at first bag"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {notify ? "A ping lands when the first bag drops." : "No ping set."}
        </p>
      </div>
    );
  }
);

export default BaggageClaimStatusRow;
