"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineTareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weight with the container in kilograms. */
  grossKg: number;
  /** Weight of the container in kilograms. */
  tareKg: number;
}

const num = (n: number) => Number(n.toFixed(2));

/** A tare row. A bar with the container part dashed and the produce part filled and a line in words (Gross 1.8 kg, tare 0.3 kg, net 1.5 kg). Weights are props from the scale, nothing is charged. */
const ProducelineTareRow = React.forwardRef<HTMLDivElement, ProducelineTareRowProps>(({ grossKg, tareKg, className, ...props }, ref) => {
  const net = grossKg - tareKg;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-4 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="h-full border-r-2 border-dashed border-foreground" style={{ width: `${grossKg > 0 ? (tareKg / grossKg) * 100 : 0}%` }} /><span className="h-full bg-foreground" style={{ width: `${grossKg > 0 ? (net / grossKg) * 100 : 0}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Gross ${num(grossKg)} kg, tare ${num(tareKg)} kg, net ${num(net)} kg`}</p>
    </div>
  );
});
ProducelineTareRow.displayName = "ProducelineTareRow";

export { ProducelineTareRow };
