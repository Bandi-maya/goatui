"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell } from "../lib/jobs-utils";

export interface NeighborhoodScore {
  label: string;
  /** 0 to 100. */
  value: number;
}

export interface NeighborhoodScoreCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  area: string;
  scores: readonly NeighborhoodScore[];
}

/** Area scores such as walkability and transit, with an overall average. */
const NeighborhoodScoreCard = React.forwardRef<HTMLDivElement, NeighborhoodScoreCardProps>(({ area, scores, className, ...props }, ref) => {
  const overall = scores.length ? Math.round(scores.reduce((a, s) => a + s.value, 0) / scores.length) : 0;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">{area}</strong>
        <span role="status" aria-label={`Overall score ${overall} out of 100`} className="text-2xl font-bold tabular-nums">{overall}</span>
      </div>
      <ul className="mt-3 space-y-2">
        {scores.map((s) => (
          <li key={s.label}>
            <div className="flex justify-between text-xs"><span>{s.label}</span><span className="tabular-nums text-muted-foreground">{s.value}</span></div>
            <Meter label={s.label} value={s.value} max={100} className="mt-1" />
          </li>
        ))}
      </ul>
    </div>
  );
});
NeighborhoodScoreCard.displayName = "NeighborhoodScoreCard";

export { NeighborhoodScoreCard };
