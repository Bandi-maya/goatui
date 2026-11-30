"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GoldenHourTimeTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  date?: string;
  goldenStart?: string;
  goldenEnd?: string;
  sunset?: string;
  blueHour?: string;
}

/** Golden hour time tile: the evening golden hour window, sunset and blue hour for a shoot date. */
export const GoldenHourTimeTile = React.forwardRef<HTMLDivElement, GoldenHourTimeTileProps>(function GoldenHourTimeTile(
  { className, date = "Sat 6 Dec", goldenStart = "5:21 PM", goldenEnd = "6:02 PM", sunset = "6:02 PM", blueHour = "6:02 to 6:28 PM", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Golden hour · {date}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{goldenStart} to {goldenEnd}</p>
      <dl className="mt-2 grid grid-cols-2 gap-2 text-xs">
        <div><dt className="text-muted-foreground">Sunset</dt><dd className="m-0 font-medium tabular-nums text-foreground">{sunset}</dd></div>
        <div><dt className="text-muted-foreground">Blue hour</dt><dd className="m-0 font-medium tabular-nums text-foreground">{blueHour}</dd></div>
      </dl>
    </div>
  );
});
