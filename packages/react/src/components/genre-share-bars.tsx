"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GenreShare { genre: string; /** Share of listening, 0 to 100. */ percent: number }

export interface GenreShareBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  genres: readonly GenreShare[];
  /** Period text, for example Last 30 days. */
  period?: string;
}

/** Top genres as horizontal bars. Each row has the genre, a bar and the percent as text, sorted high to low. The top genre is marked Top. Bars grow from zero with a short ease-out and none when motion is reduced. */
const GenreShareBars = React.forwardRef<HTMLDivElement, GenreShareBarsProps>(({ genres, period, className, ...props }, ref) => {
  const sorted = [...genres].sort((a, b) => b.percent - a.percent);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Top genres{period ? `, ${period}` : ""}</p>
      <ul className="mt-3 flex flex-col gap-2">{sorted.map((g, i) => <li key={g.genre}><div className="flex items-baseline justify-between text-sm"><span className="font-semibold text-foreground">{g.genre}{i === 0 && <span className="ml-2 rounded-md bg-foreground px-1.5 text-xs text-background">Top</span>}</span><span className="tabular-nums text-foreground">{g.percent}%</span></div><div role="meter" aria-label={`${g.genre} share`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={g.percent} className="mt-1 h-3 rounded-sm border-2 border-foreground"><div className={cn("h-full transition-[width] duration-200 ease-out motion-reduce:transition-none", i === 0 ? "bg-foreground" : "bg-foreground/60")} style={{ width: `${g.percent}%` }} /></div></li>)}</ul>
    </div>
  );
});
GenreShareBars.displayName = "GenreShareBars";

export { GenreShareBars };
