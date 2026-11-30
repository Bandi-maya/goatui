"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Forgotten glasses or lunch: the office takes it to the classroom for you. */
export interface SupplyDropOffRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrop"> {
  itemLabel?: string;
  childName?: string;
  windowLabel?: string;
  onDrop?: () => void;
}

export const SupplyDropOffRow = React.forwardRef<HTMLDivElement, SupplyDropOffRowProps>(
  function SupplyDropOffRow(
    {
      className,
      itemLabel = "Reading glasses in a red case",
      childName = "Sample Child",
      windowLabel = "drop off by 11 AM for lunch break",
      onDrop,
      ...props
    },
    ref
  ) {
    const [dropped, setDropped] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Forgot something?</p>
        <p className="mt-1 text-xs text-muted-foreground">{itemLabel}</p>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
          Front desk takes it to {childName}'s class, {windowLabel}.
        </p>
        <button
          type="button"
          onClick={() => {
            setDropped(true);
            onDrop?.();
          }}
          disabled={dropped}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {dropped ? "Dropped off" : "I dropped it off"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {dropped
            ? "Office tagged it; it reaches the classroom next break."
            : "Label it with the class name at the desk."}
        </p>
      </div>
    );
  }
);

export default SupplyDropOffRow;
