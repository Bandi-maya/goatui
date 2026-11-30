"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { useControllable } from "../lib/use-controllable";

export interface GlassCountTrackerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Glasses drunk. */
  value?: number;
  defaultValue?: number;
  /** Goal in glasses. */
  goal: number;
  /** Millilitres per glass. */
  glassMl?: number;
  onValueChange?: (glasses: number) => void;
}

/** Hydration as a row of glasses. Press a glass to fill up to it, press the last filled one to step back. Shows litres drunk against the goal. */
const GlassCountTracker = React.forwardRef<HTMLDivElement, GlassCountTrackerProps>(({ value, defaultValue = 0, goal, glassMl = 250, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<number>(value, defaultValue, onValueChange);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">Water</h3><p className="text-xs tabular-nums text-muted-foreground">{((v * glassMl) / 1000).toFixed(2)} of {((goal * glassMl) / 1000).toFixed(2)} L{v >= goal ? " · Goal met" : ""}</p></div>
      <ul className="mt-2 flex flex-wrap gap-1.5">{Array.from({ length: goal }, (_, i) => { const on = i < v; return <li key={i}><button type="button" aria-pressed={on} aria-label={`Glass ${i + 1}`} onClick={() => setV(i + 1 === v ? i : i + 1)} className="relative h-11 w-8 overflow-hidden rounded-b-md border-2 border-foreground/70 bg-background transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden className="absolute inset-x-0 bottom-0 bg-primary transition-[height] duration-200 ease-out motion-reduce:transition-none" style={{ height: on ? "85%" : "0%" }} /></button></li>; })}</ul>
    </div>
  );
});
GlassCountTracker.displayName = "GlassCountTracker";

export { GlassCountTracker };
