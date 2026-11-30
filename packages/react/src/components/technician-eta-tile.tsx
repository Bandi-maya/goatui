"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TechnicianEtaTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Technician name. */
  technician: string;
  /** Vehicle text, for example White van, plate on the booking. */
  vehicle?: string;
  /** Minutes until arrival. Zero is arrived. Supplied by the parent. */
  minutes: number;
  /** Minutes behind the first estimate, when known. */
  lateMin?: number;
}

/** A technician ETA tile. The minutes in large type and a state in words (Arriving in 18 min, Arrived, Running 10 min late) with a frame from the success, warning and primary tokens. The estimate comes from the parent, the tile does not tick. */
const TechnicianEtaTile = React.forwardRef<HTMLDivElement, TechnicianEtaTileProps>(({ technician, vehicle, minutes, lateMin = 0, className, ...props }, ref) => {
  const arrived = minutes <= 0, late = !arrived && lateMin > 0;
  return (
    <div ref={ref} role="status" className={cn("w-full max-w-xs rounded-md border-2 bg-card p-3", arrived ? "border-success" : late ? "border-warning" : "border-primary", className)} {...props}>
      <p className="text-xs text-muted-foreground">{technician}{vehicle ? `, ${vehicle}` : ""}</p>
      {arrived ? <p className="mt-0.5 text-2xl font-semibold leading-none text-foreground">Arrived</p> : <p className="mt-0.5 text-3xl font-semibold leading-none text-foreground">{minutes}<span className="ml-1 text-sm font-semibold">min</span></p>}
      <p className="mt-1 text-xs font-semibold text-foreground">{arrived ? "Technician is here" : late ? `Arriving in ${minutes} min, running ${lateMin} min late` : `Arriving in ${minutes} min`}</p>
    </div>
  );
});
TechnicianEtaTile.displayName = "TechnicianEtaTile";

export { TechnicianEtaTile };
