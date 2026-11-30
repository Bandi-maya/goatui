"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Dock carts live at the pier head: take one, bring it back. */
export interface DockCartAvailabilityRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  totalCarts?: number;
  onChange?: (taken: boolean) => void;
}

export const DockCartAvailabilityRow = React.forwardRef<HTMLDivElement, DockCartAvailabilityRowProps>(
  function DockCartAvailabilityRow(
    { className, totalCarts = 4, onChange, ...props },
    ref
  ) {
    const [taken, setTaken] = React.useState(false);
    const free = taken ? totalCarts - 1 : totalCarts;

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
          <p className="text-sm font-medium text-foreground">Dock carts</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs tabular-nums",
              free > 0 ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
            )}
          >
            {free} of {totalCarts} free
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {taken ? "You have cart 3 by your berth." : "Parked at the pier head, first come."}
        </p>
        <button
          type="button"
          onClick={() => {
            setTaken(!taken);
            onChange?.(!taken);
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            taken
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {taken ? "Return the cart" : "Take a cart"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {taken ? "Back within the hour keeps everyone friendly." : "Provisioning day? Grab one early."}
        </p>
      </div>
    );
  }
);

export default DockCartAvailabilityRow;
