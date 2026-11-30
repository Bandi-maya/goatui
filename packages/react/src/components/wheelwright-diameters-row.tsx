"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightDiametersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Diameter bands with the wheels made. */
  bands: WheelwrightBand[];
}

export interface WheelwrightBand {
  id: string;
  /** Band as written, such as Medium. */
  label: string;
  /** Wheels made in this band. */
  wheels: number;
}

/** A wheels made row. A wheel disc for each diameter band growing with the band and the count in its hub, the largest band count solid, and a line in words (Diameters 3 bands, 17 wheels, most Medium). Counts are props from the log, display only, nothing is advised. */
const WheelwrightDiametersRow = React.forwardRef<HTMLDivElement, WheelwrightDiametersRowProps>(({ bands, className, ...props }, ref) => {
  const total = bands.reduce((a, b) => a + b.wheels, 0);
  const top = Math.max(0, ...bands.map((b) => b.wheels));
  const most = bands.find((b) => b.wheels === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{bands.map((b, i) => (<li key={b.id} className="flex flex-col items-center gap-1"><span className={cn("flex items-center justify-center rounded-full border-2 border-foreground", b === most ? "bg-foreground text-background" : "bg-card")} style={{ width: `${28 + i * 10}px`, height: `${28 + i * 10}px` }}>{b.wheels}</span><span>{b.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bands.length === 0 || !most || total === 0 ? "Diameters none made" : `Diameters ${bands.length} ${bands.length === 1 ? "band" : "bands"}, ${total} ${total === 1 ? "wheel" : "wheels"}, most ${most.label}`}</p>
    </div>
  );
});
WheelwrightDiametersRow.displayName = "WheelwrightDiametersRow";

export { WheelwrightDiametersRow };
