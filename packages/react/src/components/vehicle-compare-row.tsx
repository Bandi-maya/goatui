"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VehicleCompareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Spec name, for example "Mileage". */
  label: string;
  /** One value per compared vehicle. */
  values: readonly string[];
  /** Index of the best value, if any. */
  best?: number;
  /** Vehicle names, used to label each value for screen readers. */
  vehicles?: readonly string[];
}

/** One spec across several vehicles. The best value says "best" in text. */
const VehicleCompareRow = React.forwardRef<HTMLDivElement, VehicleCompareRowProps>(({ label, values, best, vehicles, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label} className={cn("grid w-full max-w-[640px] items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-card-foreground", className)} style={{ gridTemplateColumns: `8rem repeat(${values.length}, minmax(0, 1fr))` }} {...props}>
    <span className="text-xs text-muted-foreground">{label}</span>
    {values.map((v, i) => (
      <span key={i} className={cn("tabular-nums", best === i && "font-bold text-success")}>{vehicles?.[i] ? <span className="sr-only">{vehicles[i]}: </span> : null}{v}{best === i ? <span className="text-[11px]"> (best)</span> : null}</span>
    ))}
  </div>
));
VehicleCompareRow.displayName = "VehicleCompareRow";

export { VehicleCompareRow };
