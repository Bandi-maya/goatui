"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairColorFormulaCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  client?: string;
  baseShade?: string;
  developerVolume?: number;
  mixRatio?: string;
  processingMinutes?: number;
}

/** Hair color formula card: the exact mix a client's color was done with. */
export const HairColorFormulaCard = React.forwardRef<HTMLDivElement, HairColorFormulaCardProps>(function HairColorFormulaCard(
  { className, client = "Neha Joshi", baseShade = "6.3 Dark golden blonde", developerVolume = 20, mixRatio = "1 : 1.5", processingMinutes = 35, ...props }, ref
) {
  const rows: [string, string][] = [
    ["Base shade", baseShade],
    ["Developer", `${developerVolume} vol`],
    ["Mix ratio", mixRatio],
    ["Processing", `${processingMinutes} min`],
  ];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{client}</p>
      <p className="text-xs text-muted-foreground">Color formula</p>
      <dl className="mt-2 space-y-1.5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 rounded-md bg-muted px-2.5 py-1.5">
            <dt className="text-xs text-muted-foreground">{k}</dt>
            <dd className="min-w-0 break-words text-right font-mono text-xs font-medium tabular-nums text-foreground">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
});
