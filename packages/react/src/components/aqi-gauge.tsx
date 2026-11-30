"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/wx-utils";

export interface AqiGaugeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Air quality index, 0 to 500. */
  value: number;
  label?: string;
}

const LEVELS = [
  { max: 50, word: "Good", tone: "bg-success" },
  { max: 100, word: "Moderate", tone: "bg-warning" },
  { max: 150, word: "Unhealthy for sensitive groups", tone: "bg-warning" },
  { max: 200, word: "Unhealthy", tone: "bg-destructive" },
  { max: 300, word: "Very unhealthy", tone: "bg-destructive" },
  { max: 500, word: "Hazardous", tone: "bg-foreground" },
] as const;

const levelOf = (v: number) => LEVELS.find((l) => v <= l.max) ?? LEVELS[LEVELS.length - 1];

/** Air quality index on a 0 to 500 scale. The level is always written next to the number. */
const AqiGauge = React.forwardRef<HTMLDivElement, AqiGaugeProps>(({ value, label = "Air quality index", className, ...props }, ref) => {
  const v = clamp(Math.round(value), 0, 500);
  const level = levelOf(v);
  return (
    <div ref={ref} className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-3xl font-semibold tabular-nums">{v}</span>
      </div>
      <p className="text-sm font-semibold">{level.word}</p>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={500} aria-valuenow={v} aria-valuetext={`${v}, ${level.word}`} className="relative mt-3 flex h-2 gap-0.5">
        {LEVELS.map((l, i) => (
          <span key={l.word} className={cn("h-full rounded-full", l.tone, l === level ? "opacity-100" : "opacity-30")} style={{ flexGrow: l.max - (i ? LEVELS[i - 1].max : 0) }} />
        ))}
        <span aria-hidden="true" className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-foreground" style={{ left: `${(v / 500) * 100}%` }} />
      </div>
    </div>
  );
});
AqiGauge.displayName = "AqiGauge";

export { AqiGauge };
