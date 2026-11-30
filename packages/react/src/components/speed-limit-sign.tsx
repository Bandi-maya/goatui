"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpeedLimitSignProps extends React.HTMLAttributes<HTMLDivElement> {
  limit: number;
  /** Your current speed, optional. */
  speed?: number;
  unit?: "km/h" | "mph";
}

/** A speed limit sign: a round badge with a thick ring and the limit. When your speed is passed in it also shows it beside the sign and says Over the limit by N with a mark when above. */
const SpeedLimitSign = React.forwardRef<HTMLDivElement, SpeedLimitSignProps>(({ limit, speed, unit = "km/h", className, ...props }, ref) => {
  const over = speed !== undefined && speed > limit;
  return (
    <div ref={ref} className={cn("inline-flex items-center gap-3 rounded-md border border-border bg-card p-2", className)} {...props}>
      <div role="img" aria-label={`Speed limit ${limit} ${unit}`} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[5px] border-foreground bg-card"><span className="text-xl font-semibold tabular-nums leading-none text-foreground">{limit}</span></div>
      {speed !== undefined && <div><p className="text-xs text-muted-foreground">Your speed</p><p className="text-lg font-semibold tabular-nums leading-tight text-foreground">{speed} <span className="text-xs font-normal">{unit}</span></p><p className="text-xs font-semibold text-foreground">{over && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{over ? `Over the limit by ${speed - limit}` : "Within the limit"}</p></div>}
    </div>
  );
});
SpeedLimitSign.displayName = "SpeedLimitSign";

export { SpeedLimitSign };
