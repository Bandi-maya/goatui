"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorSensorsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sensors listed on the job. */
  sensors: GaragedoorSensor[];
}

export interface GaragedoorSensor {
  id: string;
  /** Sensor as written. */
  label: string;
  /** True when the sensor is fitted. */
  fitted: boolean;
}

/** A door sensors row. A cell for each listed sensor with its name and the word fitted with a tick or not fitted with a dashed outline and a ring, and a line in words (Sensors 2 listed, 1 fitted, 1 not fitted). States are props from the desk, nothing is advised. */
const GaragedoorSensorsRow = React.forwardRef<HTMLDivElement, GaragedoorSensorsRowProps>(({ sensors, className, ...props }, ref) => {
  const f = sensors.filter((s) => s.fitted).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-2 gap-2">{sensors.map((s) => (<li key={s.id} className={cn("flex flex-col gap-0.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", s.fitted ? "bg-foreground text-background" : "border-dashed text-foreground")}><span>{s.label}</span><span className="flex items-center gap-1">{s.fitted ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{s.fitted ? "fitted" : "not fitted"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sensors.length === 0 ? "Sensors none listed" : `Sensors ${sensors.length} listed, ${f} fitted, ${sensors.length - f} not fitted`}</p>
    </div>
  );
});
GaragedoorSensorsRow.displayName = "GaragedoorSensorsRow";

export { GaragedoorSensorsRow };
