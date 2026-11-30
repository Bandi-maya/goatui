"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeatherboardLeafletsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Leaflets taken. */
  taken: number;
  /** Leaflets put in the rack. */
  leaflets: number;
}


/** A leaflets row. A slim leaflet for each one put in the rack, solid for one taken and an outline for one left, and a line in words (Leaflets 6 of 10 leaflets taken). Counts are props from the board, display only, nothing is advised. */
const WeatherboardLeafletsRow = React.forwardRef<HTMLDivElement, WeatherboardLeafletsRowProps>(({ taken, leaflets, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(leaflets, 24) }, (_, i) => (<li key={i} className={cn("block h-8 w-5 rounded-sm border-2 border-foreground", i < taken ? "bg-foreground" : "bg-card")} />))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Leaflets ${taken} of ${leaflets} leaflets taken`}</p>
    </div>
  );
});
WeatherboardLeafletsRow.displayName = "WeatherboardLeafletsRow";

export { WeatherboardLeafletsRow };
