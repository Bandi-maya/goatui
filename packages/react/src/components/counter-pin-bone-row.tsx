"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pin bones out, or the fillet as it comes. */
export interface CounterPinBoneRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pre-picked option for demos; null starts unpicked. */
  initialPinBone?: string | null;
}

export const CounterPinBoneRow = React.forwardRef<HTMLDivElement, CounterPinBoneRowProps>(
  function CounterPinBoneRow({ className, initialPinBone = "Pin-boned", ...props }, ref) {
    const options = ["Pin-boned", "As it comes"];
    const [pin, setPin] = React.useState<string | null>(initialPinBone);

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
          <p className="text-sm font-medium text-foreground">Pin bones</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            filleted to order
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Every fillet is cut from the whole fish while you watch.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={pin === o}
              onClick={() => setPin(o)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                pin === o ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {pin === "Pin-boned"
            ? "Pin-boned: every bone out, checked twice by hand."
            : pin === "As it comes"
              ? "As it comes: a minute with the tweezers at home."
              : "Say the word and the tweezers come out at the counter."}
        </p>
      </div>
    );
  }
);

export default CounterPinBoneRow;
