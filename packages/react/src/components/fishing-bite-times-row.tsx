"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** One solunar bite window. */
export interface BiteWindow {
  label: string;
  kind: "Major" | "Minor";
}

/** When the fish bite today: solunar windows and water temperature. */
export interface FishingBiteTimesRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPlan"> {
  windows?: BiteWindow[];
  waterTempC?: number;
  onPlan?: (label: string) => void;
}

const DEFAULT_WINDOWS: BiteWindow[] = [
  { label: "6:10-7:40 AM", kind: "Major" },
  { label: "12:20-1:50 PM", kind: "Minor" },
  { label: "6:45-8:15 PM", kind: "Major" },
];

export const FishingBiteTimesRow = React.forwardRef<HTMLDivElement, FishingBiteTimesRowProps>(
  function FishingBiteTimesRow(
    { className, windows = DEFAULT_WINDOWS, waterTempC = 24, onPlan, ...props },
    ref
  ) {
    const [planned, setPlanned] = React.useState<string | null>(null);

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
          <p className="text-sm font-medium text-foreground">Bite times</p>
          <span className="text-xs tabular-nums text-muted-foreground">Water {waterTempC} C</span>
        </div>
        <div className="mt-2 space-y-1">
          {windows.map((w) => (
            <button
              key={w.label}
              type="button"
              aria-pressed={w.label === planned}
              onClick={() => {
                setPlanned(w.label);
                onPlan?.(w.label);
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-md border px-2.5 py-1.5",
                w.label === planned
                  ? "border-primary bg-primary/5"
                  : "border-border bg-transparent"
              )}
            >
              <span className="text-xs font-medium tabular-nums text-foreground">{w.label}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-medium",
                  w.kind === "Major"
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {w.kind}
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {planned ? `Planned: ${planned}. Rod's ready.` : "Tap a window to plan around it."}
        </p>
      </div>
    );
  }
);

export default FishingBiteTimesRow;
