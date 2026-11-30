"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/auto-utils";

export interface EnergyLogEntry {
  id: string;
  date: string;
  /** Energy or fuel added. */
  amount: number;
  /** Cost of the fill or session. */
  cost?: number;
}

export interface VehicleEnergyLogProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  entries: readonly EnergyLogEntry[];
  /** Unit of amount, for example "kWh" or "L". */
  unit?: string;
  currency?: string;
  title?: string;
}

/** A fuel or charge log as a table with totals. */
const VehicleEnergyLog = React.forwardRef<HTMLDivElement, VehicleEnergyLogProps>(({ entries, unit = "kWh", currency = "$", title = "Energy log", className, ...props }, ref) => {
  const total = entries.reduce((a, e) => a + e.amount, 0);
  const cost = entries.reduce((a, e) => a + (e.cost ?? 0), 0);
  const hasCost = entries.some((e) => e.cost !== undefined);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[400px]", className)} {...props}>
      <table className="w-full text-sm">
        <caption className="pb-2 text-left text-sm font-bold">{title}</caption>
        <thead className="text-xs text-muted-foreground">
          <tr><th scope="col" className="text-left font-medium">Date</th><th scope="col" className="text-right font-medium">{unit}</th>{hasCost ? <th scope="col" className="text-right font-medium">Cost</th> : null}</tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.id} className="border-t border-border"><th scope="row" className="py-2 text-left font-normal">{e.date}</th><td className="text-right tabular-nums">{e.amount}</td>{hasCost ? <td className="text-right tabular-nums">{e.cost !== undefined ? `${currency}${e.cost.toFixed(2)}` : "-"}</td> : null}</tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-border font-semibold"><th scope="row" className="py-2 text-left">Total</th><td className="text-right tabular-nums">{+total.toFixed(1)}</td>{hasCost ? <td className="text-right tabular-nums">{currency}{cost.toFixed(2)}</td> : null}</tr>
        </tfoot>
      </table>
    </div>
  );
});
VehicleEnergyLog.displayName = "VehicleEnergyLog";

export { VehicleEnergyLog };
