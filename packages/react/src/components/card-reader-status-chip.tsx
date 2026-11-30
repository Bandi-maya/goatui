"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Is the card reader alive: battery, signal, ready to tap. */
export interface CardReaderStatusChipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRetry"> {
  batteryPercent?: number;
  signalLabel?: string;
  onRetry?: () => void;
}

export const CardReaderStatusChip = React.forwardRef<HTMLDivElement, CardReaderStatusChipProps>(
  function CardReaderStatusChip(
    {
      className,
      batteryPercent = 62,
      signalLabel = "4G, strong",
      onRetry,
      ...props
    },
    ref
  ) {
    const [reconnected, setReconnected] = React.useState(false);
    const online = reconnected || batteryPercent > 20;

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex flex-wrap items-center gap-2 rounded-md border border-border bg-card px-3 py-2 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          aria-hidden
          className={cn("h-2 w-2 rounded-full", online ? "bg-success" : "bg-destructive")}
        />
        <p className="text-xs text-muted-foreground">
          Card reader, {online ? "taking cards" : "offline"}. Battery {batteryPercent}%, {signalLabel}.
        </p>
        {!online && (
          <button
            type="button"
            onClick={() => {
              setReconnected(true);
              onRetry?.();
            }}
            className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Retry
          </button>
        )}
        <span role="status" aria-live="polite" className="sr-only">
          {online ? "Card reader online" : "Card reader offline"}
        </span>
      </div>
    );
  }
);

export default CardReaderStatusChip;
