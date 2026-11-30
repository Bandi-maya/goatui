"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DriveQueueTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Drive location name. */
  location: string;
  /** People waiting. */
  waiting: number;
  /** Estimated wait in minutes, supplied by the drive team. */
  waitMinutes: number;
  /** Opening hours text, for example Open until 6:00 pm. */
  hours: string;
}

/** A drive location and queue tile. Location and hours, the wait in large type, people waiting in words, and a state: Short wait (success, under 15 min), Busy (warning, under 40 min) or Long wait (destructive). */
const DriveQueueTile = React.forwardRef<HTMLDivElement, DriveQueueTileProps>(({ location, waiting, waitMinutes, hours, className, ...props }, ref) => {
  const short = waitMinutes < 15, busy = !short && waitMinutes < 40;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", short ? "border-success" : busy ? "border-warning" : "border-destructive", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{location}</p>
      <p className="text-xs text-muted-foreground">{hours}</p>
      <p className="mt-1 text-4xl font-bold tabular-nums text-foreground">{waitMinutes}<span className="ml-1 text-sm font-semibold">min wait</span></p>
      <p className="text-xs text-foreground">{waiting} {waiting === 1 ? "person" : "people"} waiting</p>
      <p role="status" className="text-xs font-semibold text-foreground">{short ? "Short wait" : busy ? "Busy" : "Long wait"}</p>
    </div>
  );
});
DriveQueueTile.displayName = "DriveQueueTile";

export { DriveQueueTile };
