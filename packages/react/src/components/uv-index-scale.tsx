"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/wx-utils";

export interface UvIndexScaleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** UV index, 0 to 11 (11 and above is Extreme). */
  value: number;
}

const uvWord = (v: number) => (v <= 2 ? "Low" : v <= 5 ? "Moderate" : v <= 7 ? "High" : v <= 10 ? "Very high" : "Extreme");

/** UV index on an 11 step scale with a marker. The level and a sun protection hint are written. */
const UvIndexScale = React.forwardRef<HTMLDivElement, UvIndexScaleProps>(({ value, className, ...props }, ref) => {
  const v = clamp(Math.round(value), 0, 11);
  const word = uvWord(v);
  return (
    <div ref={ref} className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between"><span className="text-sm text-muted-foreground">UV index</span><span className="text-3xl font-semibold tabular-nums">{v}</span></div>
      <p className="text-sm font-semibold">{word}</p>
      <div role="meter" aria-label="UV index" aria-valuemin={0} aria-valuemax={11} aria-valuenow={v} aria-valuetext={`${v}, ${word}`} className="mt-3 flex gap-0.5">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={cn("h-2 flex-1 rounded-sm", i <= v ? "bg-primary" : "bg-secondary", i === v && "h-4 -mt-1 rounded-full")} />
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{v <= 2 ? "No protection needed." : v <= 7 ? "Wear sunscreen and seek shade at midday." : "Avoid midday sun. Cover up and use sunscreen."}</p>
    </div>
  );
});
UvIndexScale.displayName = "UvIndexScale";

export { UvIndexScale };
