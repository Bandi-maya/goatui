"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Pick the best frame from a burst; others get culled. */
export interface BurstPickRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  frameCount?: number;
  suggestedFrame?: number;
  onChange?: (frame: number) => void;
}

export const BurstPickRow = React.forwardRef<HTMLDivElement, BurstPickRowProps>(
  function BurstPickRow(
    { className, frameCount = 6, suggestedFrame = 2, onChange, ...props },
    ref
  ) {
    const [picked, setPicked] = React.useState(suggestedFrame);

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
          <p className="text-sm font-medium text-foreground tabular-nums">Burst · {frameCount} frames</p>
          <span className="text-[11px] text-muted-foreground">Suggested: frame {suggestedFrame + 1}</span>
        </div>
        <div className="mt-2.5 grid grid-cols-6 gap-1.5">
          {Array.from({ length: frameCount }, (_, i) => {
            const active = picked === i;
            return (
              <button
                key={i}
                type="button"
                aria-pressed={active}
                aria-label={`Frame ${i + 1}`}
                onClick={() => {
                  setPicked(i);
                  onChange?.(i);
                }}
                className={cn(
                  "relative aspect-square rounded-sm bg-gradient-to-br transition-shadow",
                  i % 2 === 0 ? "from-primary/30 to-warning/30" : "from-success/30 to-primary/30",
                  active && "ring-2 ring-primary"
                )}
              >
                {active && (
                  <span className="absolute right-0.5 top-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckIcon className="h-2 w-2" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

export default BurstPickRow;
