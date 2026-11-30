"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell } from "../lib/auto-utils";

export interface DrivingScoreFactor {
  label: string;
  value: number;
}

export interface DrivingScoreCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** Overall score 0 to 100. */
  score: number;
  factors?: readonly DrivingScoreFactor[];
}

const grade = (s: number) => (s >= 90 ? "Excellent" : s >= 75 ? "Good" : s >= 60 ? "Fair" : "Needs work");

/** An overall driving score with a grade word and factor meters. */
const DrivingScoreCard = React.forwardRef<HTMLDivElement, DrivingScoreCardProps>(({ score, factors = [], className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[320px]", className)} {...props}>
    <div role="status" aria-label={`Driving score ${score} out of 100, ${grade(score)}`} className="flex items-baseline gap-2">
      <span aria-hidden="true" className="text-4xl font-bold tabular-nums">{score}</span>
      <span aria-hidden="true" className="text-sm font-semibold text-muted-foreground">{grade(score)}</span>
    </div>
    <ul className="mt-3 space-y-2">
      {factors.map((f) => (
        <li key={f.label}>
          <div className="flex justify-between text-xs"><span>{f.label}</span><span className="tabular-nums text-muted-foreground">{f.value}</span></div>
          <Meter value={f.value} max={100} label={f.label} className="mt-1" />
        </li>
      ))}
    </ul>
  </div>
));
DrivingScoreCard.displayName = "DrivingScoreCard";

export { DrivingScoreCard };
