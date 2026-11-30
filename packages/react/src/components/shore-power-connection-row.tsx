"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Shore power: plugged in, breaker on, drawing quietly. */
export interface ShorePowerConnectionRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  ampLabel?: string;
  drawLabel?: string;
  onChange?: (connected: boolean) => void;
}

export const ShorePowerConnectionRow = React.forwardRef<HTMLDivElement, ShorePowerConnectionRowProps>(
  function ShorePowerConnectionRow(
    {
      className,
      ampLabel = "30 A",
      drawLabel = "drawing 4 A",
      onChange,
      ...props
    },
    ref
  ) {
    const [connected, setConnected] = React.useState(true);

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
          <p className="text-sm font-medium text-foreground">Shore power, {ampLabel}</p>
          <button
            type="button"
            role="switch"
            aria-checked={connected}
            aria-label="Shore power connected"
            onClick={() => {
              setConnected(!connected);
              onChange?.(!connected);
            }}
            className={cn(
              "relative h-5 w-9 rounded-full transition-colors",
              connected ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-primary-foreground transition-transform",
                connected && "translate-x-4"
              )}
            />
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-1 text-xs tabular-nums text-muted-foreground">
          {connected
            ? `Connected, ${drawLabel}. Charger on float.`
            : "Unplugged. The fridge is on battery now."}
        </p>
      </div>
    );
  }
);

export default ShorePowerConnectionRow;
