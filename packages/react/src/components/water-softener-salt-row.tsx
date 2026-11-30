"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Water softener: salt level and when the next regeneration runs. */
export interface WaterSoftenerSaltRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRegenerate"> {
  saltLevel?: number;
  nextRegenLabel?: string;
  onRegenerate?: () => void;
}

export const WaterSoftenerSaltRow = React.forwardRef<
  HTMLDivElement,
  WaterSoftenerSaltRowProps
>(function WaterSoftenerSaltRow(
  {
    className,
    saltLevel = 35,
    nextRegenLabel = "Thursday, 2 AM",
    onRegenerate,
    ...props
  },
  ref
) {
  const [queued, setQueued] = React.useState(false);
  const low = saltLevel <= 40;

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
        <p className="text-sm font-medium text-foreground">Water softener</p>
        {low ? (
          <span className="rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
            Salt low
          </span>
        ) : null}
      </div>
      <div className="mt-2 flex items-center gap-3">
        <div
          role="progressbar"
          aria-valuenow={saltLevel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Salt level"
          className="h-2 flex-1 overflow-hidden rounded-full bg-border"
        >
          <div
            className={cn("h-full rounded-full", low ? "bg-warning" : "bg-success")}
            style={{ width: `${saltLevel}%` }}
          />
        </div>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{saltLevel}%</span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {low ? "Add a 10 kg block this week. " : ""}Next regeneration{" "}
        <span className="font-medium text-foreground">{nextRegenLabel}</span>
      </p>
      <button
        type="button"
        disabled={queued}
        onClick={() => {
          setQueued(true);
          onRegenerate?.();
        }}
        className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-60"
      >
        {queued ? (
          <>
            <CheckIcon className="h-3 w-3 text-success" /> Queued for tonight
          </>
        ) : (
          "Regenerate now"
        )}
      </button>
    </div>
  );
});

export default WaterSoftenerSaltRow;
