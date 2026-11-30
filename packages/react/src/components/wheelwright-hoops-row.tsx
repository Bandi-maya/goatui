"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightHoopsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hoop diameters with the hoops in stock. */
  diameters: WheelwrightHoop[];
}

export interface WheelwrightHoop {
  id: string;
  /** Diameter in centimetres. */
  cm: number;
  /** Hoops in stock. */
  hoops: number;
}

/** An iron hoops row. A ring for each diameter drawn to scale with the centimetres and count under it, and a line in words (Hoops 3 diameters, 14 hoops, widest 120 cm). Counts are props from the yard, display only, nothing is advised. */
const WheelwrightHoopsRow = React.forwardRef<HTMLDivElement, WheelwrightHoopsRowProps>(({ diameters, className, ...props }, ref) => {
  const total = diameters.reduce((a, d) => a + d.hoops, 0);
  const widest = Math.max(0, ...diameters.map((d) => d.cm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{diameters.map((d) => (<li key={d.id} className="flex flex-col items-center gap-1"><span className="block rounded-full border-4 border-foreground" style={{ width: `${Math.max(16, widest ? (d.cm / widest) * 56 : 16)}px`, height: `${Math.max(16, widest ? (d.cm / widest) * 56 : 16)}px` }} /><span>{d.cm} cm</span><span>x{d.hoops}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{diameters.length === 0 || total === 0 ? "Hoops none in stock" : `Hoops ${diameters.length} ${diameters.length === 1 ? "diameter" : "diameters"}, ${total} ${total === 1 ? "hoop" : "hoops"}, widest ${widest} cm`}</p>
    </div>
  );
});
WheelwrightHoopsRow.displayName = "WheelwrightHoopsRow";

export { WheelwrightHoopsRow };
