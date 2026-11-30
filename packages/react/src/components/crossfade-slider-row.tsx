"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrossfadeSliderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Seconds, 0 to max. 0 means Off. */
  seconds?: number;
  defaultSeconds?: number;
  max?: number;
  onSecondsChange?: (seconds: number) => void;
}

/** A crossfade setting row. The label, the value in words (Off, or 6 seconds), a range slider with 1 second steps and end labels, and a hint that says what it does at the chosen value. */
const CrossfadeSliderRow = React.forwardRef<HTMLDivElement, CrossfadeSliderRowProps>(({ seconds, defaultSeconds = 0, max = 12, onSecondsChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSeconds), v = seconds ?? inner, id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><label htmlFor={id} className="text-sm font-semibold text-foreground">Crossfade</label><span className="text-sm font-semibold tabular-nums text-foreground">{v === 0 ? "Off" : `${v} ${v === 1 ? "second" : "seconds"}`}</span></div>
      <input id={id} type="range" min={0} max={max} step={1} value={v} aria-valuetext={v === 0 ? "Off" : `${v} seconds`} onChange={(e) => { const n = Number(e.target.value); setInner(n); onSecondsChange?.(n); }} className="mt-2 h-6 w-full cursor-pointer accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
      <div className="flex justify-between text-xs text-muted-foreground"><span>Off</span><span>{max} s</span></div>
      <p className="mt-1 text-xs text-muted-foreground">{v === 0 ? "Tracks play one after another with no overlap." : `Each track fades out over the last ${v} s as the next fades in.`}</p>
    </div>
  );
});
CrossfadeSliderRow.displayName = "CrossfadeSliderRow";

export { CrossfadeSliderRow };
