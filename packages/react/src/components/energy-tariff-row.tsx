"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const fmtRate = (n: number) => `Rs ${n.toFixed(2)}`;

export interface TariffSlot {
  id: string;
  label: string;
  hours: string;
  rate: number;
  current?: boolean;
}

const DEFAULT_SLOTS: TariffSlot[] = [
  { id: "t1", label: "Off-peak", hours: "11 PM - 6 AM", rate: 4.1 },
  { id: "t2", label: "Day", hours: "6 AM - 6 PM", rate: 6.8, current: true },
  { id: "t3", label: "Peak", hours: "6 PM - 11 PM", rate: 9.25 },
];

/** Electricity tariff schedule with the active rate highlighted. */
export interface EnergyTariffRowProps extends React.HTMLAttributes<HTMLDivElement> {
  slots?: TariffSlot[];
  provider?: string;
}

export const EnergyTariffRow = React.forwardRef<HTMLDivElement, EnergyTariffRowProps>(
  function EnergyTariffRow(
    { className, slots = DEFAULT_SLOTS, provider = "TNEB", ...props },
    ref
  ) {
    const current = slots.find((s) => s.current);
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">Rates now</h4>
          {current && (
            <span className="text-sm font-semibold text-primary tabular-nums">
              {fmtRate(current.rate)}/kWh
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{provider} time-of-day plan</p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-2">
          {slots.map((s) => (
            <li
              key={s.id}
              className={cn(
                "flex items-center justify-between rounded-md border px-3 py-2 text-sm",
                s.current ? "border-primary bg-primary/10" : "border-transparent"
              )}
            >
              <span className="min-w-0">
                <span className="block text-foreground">{s.label}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">{s.hours}</span>
              </span>
              <span className={cn("shrink-0 font-medium tabular-nums", s.current ? "text-primary" : "text-foreground")}>
                {fmtRate(s.rate)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default EnergyTariffRow;
