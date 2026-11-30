"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QueueSpotTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Orders in front of yours. */
  ahead: number;
  /** Minutes per order, for the time estimate. */
  minutesEach?: number;
}

/** An order queue position tile. A row of dots, one per order ahead (outlined) and a solid square for yours, then the position in words with a time estimate. Zero ahead says You are next. More than nine ahead folds into a plus count. */
const QueueSpotTile = React.forwardRef<HTMLDivElement, QueueSpotTileProps>(({ ahead, minutesEach = 2, className, ...props }, ref) => {
  const shown = Math.min(ahead, 9);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your place in the queue</p>
      <p className="mt-1 text-2xl font-semibold text-foreground">{ahead === 0 ? "You are next" : `${ahead} ${ahead === 1 ? "order" : "orders"} ahead`}</p>
      <div aria-hidden className="mt-3 flex items-center gap-1.5">
        {Array.from({ length: shown }, (_, i) => <span key={i} className="h-4 w-4 rounded-full border-2 border-foreground" />)}
        {ahead > 9 && <span className="text-xs font-semibold text-foreground">+{ahead - 9}</span>}
        <span className="h-4 w-4 rounded-sm bg-foreground" />
        <span className="ml-1 text-xs font-semibold text-foreground">You</span>
      </div>
      <p className="mt-3 text-sm text-foreground">{ahead === 0 ? "Your drink is up next." : `About ${ahead * minutesEach} min to wait.`}</p>
    </div>
  );
});
QueueSpotTile.displayName = "QueueSpotTile";

export { QueueSpotTile };
