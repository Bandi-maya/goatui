"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Fill the tanks at the dock tap before a long weekend out. */
export interface FreshWaterFillRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onFill"> {
  tankLabel?: string;
  tapLabel?: string;
  onFill?: () => void;
}

export const FreshWaterFillRow = React.forwardRef<HTMLDivElement, FreshWaterFillRowProps>(
  function FreshWaterFillRow(
    {
      className,
      tankLabel = "2 x 120 L tanks",
      tapLabel = "tap at berth B row",
      onFill,
      ...props
    },
    ref
  ) {
    const [filled, setFilled] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Fresh water</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs",
              filled ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {filled ? "Tanks full" : "Half"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {tankLabel}; {tapLabel}.
        </p>
        <button
          type="button"
          onClick={() => {
            setFilled(true);
            onFill?.();
          }}
          disabled={filled}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {filled ? "Filled" : "Mark as filled"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {filled
            ? "Enough for four days of careful use."
            : "Flush the dock hose for a minute before filling."}
        </p>
      </div>
    );
  }
);

export default FreshWaterFillRow;
