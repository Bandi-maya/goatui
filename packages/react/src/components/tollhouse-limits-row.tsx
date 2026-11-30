"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseLimitsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Posted weight limit in tonnes. */
  tonnes: number;
  /** Posted height limit in metres. */
  height: number;
  /** Posted width limit in metres. */
  width: number;
}


/** A posted limits row. Three round signs with the weight, height and width as posted and a unit under each, and a line in words (Limits 7.5 t, 3.2 m high, 2.4 m wide). Values are props copied from the posted signs, display only, nothing is advised. */
const TollhouseLimitsRow = React.forwardRef<HTMLDivElement, TollhouseLimitsRowProps>(({ tonnes, height, width, className, ...props }, ref) => {
  const sign = (v: number, unit: string) => (
    <li className="flex flex-col items-center gap-1"><span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-foreground bg-card text-sm tabular-nums">{v}</span><span>{unit}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around text-xs font-bold text-foreground">{sign(tonnes, "tonnes")}{sign(height, "m high")}{sign(width, "m wide")}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Limits ${tonnes} t, ${height} m high, ${width} m wide`}</p>
    </div>
  );
});
TollhouseLimitsRow.displayName = "TollhouseLimitsRow";

export { TollhouseLimitsRow };
