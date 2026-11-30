"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CarpoolWeek {
  weekLabel: string;
  driverName: string;
}

/** Whose turn it is to drive this week, with a swap request. */
export interface CarpoolRotationRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSwap"> {
  weeks?: CarpoolWeek[];
  yourName?: string;
  onSwap?: () => void;
}

const DEFAULT_WEEKS: CarpoolWeek[] = [
  { weekLabel: "This week", driverName: "You" },
  { weekLabel: "Dec 1", driverName: "Sample Parent Rao" },
  { weekLabel: "Dec 8", driverName: "Sample Parent Chen" },
];

export const CarpoolRotationRow = React.forwardRef<HTMLDivElement, CarpoolRotationRowProps>(
  function CarpoolRotationRow(
    { className, weeks = DEFAULT_WEEKS, yourName = "You", onSwap, ...props },
    ref
  ) {
    const [swapSent, setSwapSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Carpool rotation</p>
        <ul className="mt-2 space-y-1.5">
          {weeks.map((w, i) => (
            <li
              key={w.weekLabel}
              className={cn(
                "flex items-center justify-between rounded-md px-2 py-1.5 text-xs tabular-nums",
                i === 0 ? "bg-muted font-medium text-foreground" : "text-muted-foreground"
              )}
            >
              <span>{w.weekLabel}</span>
              <span>{w.driverName === "You" ? `${yourName} drive` : `${w.driverName} drives`}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setSwapSent(true);
            onSwap?.();
          }}
          disabled={swapSent}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {swapSent ? "Swap requested" : "Ask to swap a week"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {swapSent
            ? "The other parents got your swap request."
            : "Everyone in the pool sees the same rota."}
        </p>
      </div>
    );
  }
);

export default CarpoolRotationRow;
