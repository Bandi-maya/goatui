"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Tapped in, tapped out, and what the journey cost. */
export interface ContactlessTapInRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onTap"> {
  stationLabel?: string;
  chargeLabel?: string;
  onTap?: (tappedIn: boolean) => void;
}

export const ContactlessTapInRow = React.forwardRef<HTMLDivElement, ContactlessTapInRowProps>(
  function ContactlessTapInRow(
    {
      className,
      stationLabel = "Sample Road",
      chargeLabel = "$2.80",
      onTap,
      ...props
    },
    ref
  ) {
    const [tappedIn, setTappedIn] = React.useState(false);
    const [done, setDone] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Contactless journey</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              tappedIn ? "bg-primary/10 text-primary" : done ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {tappedIn ? "On board" : done ? "Complete" : "Not started"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {tappedIn ? `Tapped in at ${stationLabel}.` : done ? `${stationLabel} to Sample Street.` : "Same card in and out, always."}
        </p>
        {!done && (
          <button
            type="button"
            onClick={() => {
              const next = !tappedIn;
              setTappedIn(next);
              setDone(!next);
              onTap?.(next);
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            {tappedIn ? "Tap out" : "Tap in"}
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs tabular-nums text-muted-foreground">
          {tappedIn
            ? "Remember to tap out or the maximum fare applies."
            : done
              ? `Charged ${chargeLabel}. Receipt in the journey history.`
              : "No card clash: one card per pocket."}
        </p>
      </div>
    );
  }
);

export default ContactlessTapInRow;
