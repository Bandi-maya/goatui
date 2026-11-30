"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconLampRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Flashes in each period. */
  flashes: number;
  /** Length of one period in seconds. */
  periodSeconds: number;
  /** Length of one flash in seconds. */
  flashSeconds: number;
  /** Colour of the light as written, for example white. */
  colour?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A lamp character row. One period of the light as a bar, each flash a solid block with an equal dark gap after it and the rest of the period dark, and the character in words (Flashes 2 times every 10 s, white). The flashes and timing are props from the chart, nothing is advised about navigation. */
const BeaconLampRow = React.forwardRef<HTMLDivElement, BeaconLampRowProps>(({ flashes, periodSeconds, flashSeconds, colour, className, ...props }, ref) => {
  const p = Math.max(1, periodSeconds);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-5 w-full rounded-md border-2 border-foreground bg-card">{Array.from({ length: flashes }, (_, i) => <span key={i} className="absolute top-0 h-full bg-foreground" style={{ left: `${Math.min(100, (i * flashSeconds * 2 / p) * 100)}%`, width: `${Math.min(100, (flashSeconds / p) * 100)}%` }} />)}</div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>0 s</span><span>{periodSeconds} s</span></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">Flashes {plural(flashes, "time")} every {periodSeconds} s{colour ? `, ${colour}` : ""}</p>
    </div>
  );
});
BeaconLampRow.displayName = "BeaconLampRow";

export { BeaconLampRow };
