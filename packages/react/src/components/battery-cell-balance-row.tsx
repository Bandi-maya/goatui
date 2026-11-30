"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface CellGroup {
  name: string;
  volts: number;
}

const DEFAULT_GROUPS: CellGroup[] = [
  { name: "A", volts: 4.12 },
  { name: "B", volts: 4.11 },
  { name: "C", volts: 4.13 },
  { name: "D", volts: 4.09 },
  { name: "E", volts: 4.12 },
  { name: "F", volts: 4.1 },
];

/** Cell balancing after a full charge: each group's resting voltage. */
export interface BatteryCellBalanceRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onBalance"> {
  groups?: CellGroup[];
  targetVolts?: number;
  onBalance?: () => void;
}

export const BatteryCellBalanceRow = React.forwardRef<
  HTMLDivElement,
  BatteryCellBalanceRowProps
>(function BatteryCellBalanceRow(
  {
    className,
    groups = DEFAULT_GROUPS,
    targetVolts = 4.12,
    onBalance,
    ...props
  },
  ref
) {
  const [balanced, setBalanced] = React.useState(false);
  const maxDev = Math.max(...groups.map((g) => Math.abs(g.volts - targetVolts)));
  const needsBalance = !balanced && maxDev > 0.015;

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
        <p className="text-sm font-medium text-foreground">Cell balancing</p>
        <span
          role="status"
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium",
            needsBalance ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
          )}
        >
          {needsBalance ? `max drift ${(maxDev * 1000).toFixed(0)} mV` : "Balanced"}
        </span>
      </div>
      <div className="mt-3 flex items-end gap-1.5" role="list" aria-label="Cell group voltages">
        {groups.map((group) => {
          const v = balanced ? targetVolts : group.volts;
          return (
            <div key={group.name} role="listitem" className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[9px] tabular-nums text-muted-foreground">
                {v.toFixed(2)}
              </span>
              <span
                className={cn(
                  "w-full rounded-sm transition-all",
                  Math.abs(v - targetVolts) > 0.015 ? "bg-warning" : "bg-success"
                )}
                style={{ height: `${Math.max(8, (v / 4.2) * 48)}px` }}
              />
              <span className="text-[9px] font-medium text-muted-foreground">{group.name}</span>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        disabled={!needsBalance}
        onClick={() => {
          setBalanced(true);
          onBalance?.();
        }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground disabled:opacity-60"
      >
        {balanced || !needsBalance ? (
          <>
            <CheckIcon className="h-3 w-3 text-success" />
            {balanced ? "Balanced overnight" : "No balancing needed"}
          </>
        ) : (
          "Balance overnight"
        )}
      </button>
    </div>
  );
});

export default BatteryCellBalanceRow;
