"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Strips or the liquid master kit. */
export interface TankTestKitChoiceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  kits?: string[];
  /** Pre-picked kit for demos; null starts unpicked. */
  initialKit?: string | null;
}

export const TankTestKitChoiceRow = React.forwardRef<HTMLDivElement, TankTestKitChoiceRowProps>(
  function TankTestKitChoiceRow(
    {
      className,
      kits = ["Strips", "Liquid master kit"],
      initialKit = "Liquid master kit",
      ...props
    },
    ref
  ) {
    const [kit, setKit] = React.useState<string | null>(initialKit);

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
          <p className="text-sm font-medium text-foreground">Test kit</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            know your water
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The kit lives next to the tank book, dry and out of the sun.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {kits.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kit === k}
              onClick={() => setKit(k)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                kit === k ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {k}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {kit !== null
            ? kit + ": " + (kit === "Strips" ? "quick dip between the big tests." : "slower, truer; the strips are for between.")
            : "Pick a kit; testing beats guessing every time."}
        </p>
      </div>
    );
  }
);

export default TankTestKitChoiceRow;
