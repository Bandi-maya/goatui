"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VehiclePlateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Make and model, such as "Toyota Prius". */
  model: string;
  color?: string;
  plate: string;
}

/** Vehicle model and colour with the licence plate in a monospace plate box. */
const VehiclePlateRow = React.forwardRef<HTMLDivElement, VehiclePlateRowProps>(({ model, color, plate, className, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={`${color ? `${color} ` : ""}${model}, plate ${plate.split("").join(" ")}`} className={cn("flex w-full max-w-[380px] items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    <span className="min-w-0 text-sm"><strong className="block truncate">{model}</strong>{color ? <span className="text-muted-foreground">{color}</span> : null}</span>
    <span aria-hidden="true" className="rounded-md border-2 border-foreground bg-background px-3 py-1 font-mono text-base font-bold uppercase tracking-widest">{plate}</span>
  </div>
));
VehiclePlateRow.displayName = "VehiclePlateRow";

export { VehiclePlateRow };
