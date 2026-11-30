"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ThirstCountdownTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  plant: string;
  /** Days until the plant needs water. Zero or less means it is thirsty now. */
  daysLeft: number;
  /** Full watering interval in days, for the drop row. */
  interval: number;
  onWater?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A tile counting the days until a plant needs water. One drop per day of the interval, filled while days remain. At zero it says Thirsty now and the Water now button takes over. */
const ThirstCountdownTile = React.forwardRef<HTMLDivElement, ThirstCountdownTileProps>(({ plant, daysLeft, interval, onWater, className, ...props }, ref) => {
  const thirsty = daysLeft <= 0, n = Math.max(0, Math.min(interval, daysLeft));
  return (
    <div ref={ref} className={cn("w-full max-w-60 rounded-md border-2 bg-card p-3", thirsty ? "border-foreground" : "border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{plant}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground" aria-live="polite">{thirsty ? "Thirsty now" : <>{daysLeft}<span className="text-sm font-normal text-muted-foreground"> day{daysLeft === 1 ? "" : "s"} until water</span></>}</p>
      <div role="img" aria-label={`${n} of ${interval} days left`} className="mt-2 flex gap-1">{Array.from({ length: interval }, (_, i) => (
        <svg key={i} aria-hidden viewBox="0 0 12 16" className="h-4 w-3 shrink-0"><path d="M6 1C6 1 1.5 7 1.5 10a4.5 4.5 0 009 0C10.5 7 6 1 6 1z" fill={i < n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" className="text-foreground" /></svg>
      ))}</div>
      {onWater && <button type="button" onClick={onWater} className={cn("mt-3 min-h-10 w-full rounded-md border-2 border-foreground px-3 text-sm font-semibold", thirsty ? "bg-foreground text-background" : "text-foreground", focus)}>{thirsty ? "Water now" : "Water early"}</button>}
    </div>
  );
});
ThirstCountdownTile.displayName = "ThirstCountdownTile";

export { ThirstCountdownTile };
