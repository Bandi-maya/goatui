"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HandSignal {
  signal: string;
  meaning: string;
}

export interface HandSignalLegendCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  signals?: HandSignal[];
}

const DEMO: HandSignal[] = [
  { signal: "Left arm out, palm down", meaning: "Slowing or stopping" },
  { signal: "Point at the ground", meaning: "Hazard on the road, pass it on" },
  { signal: "Call: car up", meaning: "Vehicle coming from behind" },
  { signal: "Call: car down", meaning: "Vehicle coming the other way" },
];

/** Hand signal legend card: the group ride signals and what each one means. */
export const HandSignalLegendCard = React.forwardRef<HTMLDivElement, HandSignalLegendCardProps>(function HandSignalLegendCard(
  { className, signals = DEMO, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Group ride signals</p>
      <dl className="mt-2 space-y-1.5">
        {signals.map((s) => (
          <div key={s.signal} className="rounded-md bg-muted px-2.5 py-1.5">
            <dt className="break-words text-xs font-medium text-foreground">{s.signal}</dt>
            <dd className="break-words text-xs text-muted-foreground">{s.meaning}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
});
