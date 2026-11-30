"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

/** Ceiling fan: five speeds plus a winter reverse toggle. */
export interface CeilingFanSpeedRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSpeedChange" | "onReverse"> {
  fanLabel?: string;
  defaultSpeed?: number;
  onSpeedChange?: (speed: number) => void;
  onReverse?: (reversed: boolean) => void;
}

export const CeilingFanSpeedRow = React.forwardRef<HTMLDivElement, CeilingFanSpeedRowProps>(
  function CeilingFanSpeedRow(
    {
      className,
      fanLabel = "Bedroom fan",
      defaultSpeed = 3,
      onSpeedChange,
      onReverse,
      ...props
    },
    ref
  ) {
    const [speed, setSpeed] = React.useState(defaultSpeed);
    const [reversed, setReversed] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{fanLabel}</p>
          <span className="text-xs tabular-nums text-muted-foreground">
            {speed === 0 ? "Off" : `Speed ${speed}`}
            {reversed ? " · reversed" : ""}
          </span>
        </div>
        <div role="radiogroup" aria-label="Fan speed" className="mt-3 flex gap-1">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={n === speed}
              aria-label={n === 0 ? "Fan off" : `Speed ${n}`}
              onClick={() => {
                setSpeed(n);
                onSpeedChange?.(n);
              }}
              className={cn(
                "flex h-8 flex-1 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors",
                n === speed
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/50"
              )}
            >
              {n === 0 ? "Off" : n}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={reversed}
          onClick={() => {
            const next = !reversed;
            setReversed(next);
            onReverse?.(next);
          }}
          className={cn(
            "mt-2 inline-flex items-center gap-1.5 rounded-md border bg-transparent px-3 py-1.5 text-xs font-medium transition-colors",
            reversed ? "border-primary/60 bg-primary/10 text-primary" : "border-border text-foreground"
          )}
        >
          <RefreshIcon className="h-3 w-3" />
          {reversed ? "Winter mode, pushing warm air down" : "Reverse for winter"}
        </button>
      </div>
    );
  }
);

export default CeilingFanSpeedRow;
