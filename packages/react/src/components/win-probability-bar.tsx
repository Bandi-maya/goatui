"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WinProbabilityBarProps extends React.HTMLAttributes<HTMLDivElement> {
  home: string;
  away: string;
  /** Chance of home win, draw and away win as shares. They are normalised to 100. */
  homeWin: number;
  draw?: number;
  awayWin: number;
}

/** Three-way split bar for home, draw and away chances, with each label and percent in text. Percents are rounded to add up to 100. */
const WinProbabilityBar = React.forwardRef<HTMLDivElement, WinProbabilityBarProps>(({ home, away, homeWin, draw = 0, awayWin, className, ...props }, ref) => {
  const sum = homeWin + draw + awayWin || 1;
  const h = Math.round((homeWin / sum) * 100), d = Math.round((draw / sum) * 100), a = 100 - h - d;
  return (
    <div ref={ref} role="img" aria-label={`${home} ${h} percent, draw ${d} percent, ${away} ${a} percent`} className={className} {...props}>
      <div className="flex h-3 overflow-hidden rounded-full bg-muted"><span className="bg-foreground" style={{ width: `${h}%` }} /><span className="bg-muted-foreground/50" style={{ width: `${d}%` }} /><span className="border-l-2 border-card bg-muted-foreground" style={{ width: `${a}%` }} /></div>
      <div className="mt-1.5 flex justify-between text-xs tabular-nums text-foreground"><span><span className="font-semibold">{h}%</span> {home}</span>{d > 0 && <span className="text-muted-foreground">Draw {d}%</span>}<span>{away} <span className="font-semibold">{a}%</span></span></div>
    </div>
  );
});
WinProbabilityBar.displayName = "WinProbabilityBar";

export { WinProbabilityBar };
