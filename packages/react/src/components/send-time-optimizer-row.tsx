"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Send when readers actually read. */
export interface SendTimeOptimizerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  currentLabel?: string;
  bestLabel?: string;
  onApply?: () => void;
}

export const SendTimeOptimizerRow = React.forwardRef<HTMLDivElement, SendTimeOptimizerRowProps>(
  function SendTimeOptimizerRow(
    {
      className,
      currentLabel = "Saturdays 9 AM",
      bestLabel = "Tuesdays 7 AM",
      onApply,
      ...props
    },
    ref
  ) {
    const [applied, setApplied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Send time</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {applied ? `Now sending ${bestLabel}.` : `You send ${currentLabel}. Readers open most ${bestLabel}.`}
        </p>
        {!applied && (
          <button
            type="button"
            onClick={() => {
              setApplied(true);
              onApply?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Move to {bestLabel}
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {applied
            ? "Moved. The next four issues will confirm the lift."
            : "Based on the last twelve issues."}
        </p>
      </div>
    );
  }
);

export default SendTimeOptimizerRow;
