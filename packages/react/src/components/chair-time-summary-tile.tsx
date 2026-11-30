"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChairService {
  name: string;
  minutes: number;
}

export interface ChairTimeSummaryTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  services?: ChairService[];
  startTime?: string;
  finishTime?: string;
}

const DEMO: ChairService[] = [
  { name: "Skin fade", minutes: 35 },
  { name: "Beard shape", minutes: 15 },
  { name: "Hot towel", minutes: 10 },
];

/** Chair time summary tile: selected services add up to total chair minutes and finish time. */
export const ChairTimeSummaryTile = React.forwardRef<HTMLDivElement, ChairTimeSummaryTileProps>(function ChairTimeSummaryTile(
  { className, services = DEMO, startTime = "4:20 PM", finishTime = "5:20 PM", ...props }, ref
) {
  const total = services.reduce((s, x) => s + x.minutes, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Chair time</p>
      <p className="text-xl font-semibold tabular-nums text-foreground">{total} min</p>
      <ul className="m-0 mt-2 list-none space-y-1 p-0">
        {services.map((s) => (
          <li key={s.name} className="flex items-baseline justify-between gap-3 text-xs">
            <span className="min-w-0 break-words text-muted-foreground">{s.name}</span>
            <span className="shrink-0 font-medium tabular-nums text-foreground">{s.minutes} min</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">In the chair <span className="tabular-nums">{startTime}</span>, done about <span className="font-semibold tabular-nums text-foreground">{finishTime}</span></p>
    </div>
  );
});
