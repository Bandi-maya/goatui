"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Load balancing: the home charger slows the car when the house needs the power. */
export interface ChargerLoadBalanceRowProps extends React.HTMLAttributes<HTMLDivElement> {
  carKw?: number;
  homeKw?: number;
  limitKw?: number;
  reasonLabel?: string;
}

export const ChargerLoadBalanceRow = React.forwardRef<
  HTMLDivElement,
  ChargerLoadBalanceRowProps
>(function ChargerLoadBalanceRow(
  {
    className,
    carKw = 4.0,
    homeKw = 3.2,
    limitKw = 7.2,
    reasonLabel = "AC + geyser running",
    ...props
  },
  ref
) {
  const total = carKw + homeKw;
  const carShare = Math.round((carKw / total) * 100);
  const limited = total >= limitKw * 0.9;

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
        <p className="text-sm font-medium text-foreground">Load balancing</p>
        <span
          role="status"
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium",
            limited ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
          )}
        >
          {limited ? "Car slowed" : "Full speed"}
        </span>
      </div>
      <div
        className="mt-3 flex h-3 overflow-hidden rounded-full"
        role="img"
        aria-label={`Car ${carKw} kilowatts, home ${homeKw} kilowatts of a ${limitKw} kilowatt limit`}
      >
        <span className="bg-primary" style={{ width: `${carShare}%` }} />
        <span className="bg-warning/70" style={{ width: `${100 - carShare}%` }} />
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>
          Car <span className="font-medium tabular-nums text-foreground">{carKw} kW</span>
        </span>
        <span>
          Home <span className="font-medium tabular-nums text-foreground">{homeKw} kW</span>
        </span>
        <span>
          Limit <span className="font-medium tabular-nums text-foreground">{limitKw} kW</span>
        </span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {limited ? `Car slowed while ${reasonLabel.toLowerCase()}.` : "Nothing else is pulling hard."}
      </p>
    </div>
  );
});

export default ChargerLoadBalanceRow;
