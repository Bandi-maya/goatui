"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DrinkSize = "small" | "medium" | "large";
export interface DrinkBuild { size: DrinkSize; milk: string; shots: number }

export interface DrinkBuildRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Drink name. */
  drink: string;
  value?: DrinkBuild;
  defaultValue?: DrinkBuild;
  onValueChange?: (value: DrinkBuild) => void;
  /** Milk choices. */
  milks?: readonly string[];
  /** Largest number of shots. */
  maxShots?: number;
}

const SIZES: readonly DrinkSize[] = ["small", "medium", "large"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** A drink customization row. Size and milk are radio chips with a tick on the chosen one, shots have minus and plus buttons that switch off at the ends, and a line spells the order out in words. */
const DrinkBuildRow = React.forwardRef<HTMLDivElement, DrinkBuildRowProps>(({ drink, value, defaultValue, onValueChange, milks = ["Whole", "Oat", "Soy", "Almond"], maxShots = 4, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<DrinkBuild>(defaultValue ?? { size: "medium", milk: milks[0], shots: 1 });
  const v = value ?? inner;
  const set = (p: Partial<DrinkBuild>) => { const n = { ...v, ...p }; if (value === undefined) setInner(n); onValueChange?.(n); };
  const chip = (on: boolean) => cn("inline-flex min-h-9 items-center gap-1 rounded-md border-2 px-3 text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-foreground bg-foreground text-background" : "border-foreground text-foreground hover:bg-muted");
  const tick = <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>;
  const step = "inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent h-9 w-9 px-0";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-base font-semibold text-foreground">{drink}</p>
      <div role="radiogroup" aria-label="Size" className="mt-3 flex flex-wrap gap-2">
        {SIZES.map((s) => <button key={s} type="button" role="radio" aria-checked={v.size === s} onClick={() => set({ size: s })} className={chip(v.size === s)}>{v.size === s && tick}{cap(s)}</button>)}
      </div>
      <div role="radiogroup" aria-label="Milk" className="mt-2 flex flex-wrap gap-2">
        {milks.map((m) => <button key={m} type="button" role="radio" aria-checked={v.milk === m} onClick={() => set({ milk: m })} className={chip(v.milk === m)}>{v.milk === m && tick}{m}</button>)}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-sm font-semibold text-foreground">Shots</span>
        <button type="button" aria-label="Remove a shot" disabled={v.shots <= 0} onClick={() => set({ shots: v.shots - 1 })} className={step}>-</button>
        <span aria-live="polite" className="w-6 text-center text-base font-semibold tabular-nums text-foreground">{v.shots}</span>
        <button type="button" aria-label="Add a shot" disabled={v.shots >= maxShots} onClick={() => set({ shots: v.shots + 1 })} className={step}>+</button>
      </div>
      <p className="mt-3 border-t border-border pt-2 text-sm text-foreground">{cap(v.size)}, {v.milk.toLowerCase()} milk, {v.shots} {v.shots === 1 ? "shot" : "shots"}</p>
    </div>
  );
});
DrinkBuildRow.displayName = "DrinkBuildRow";

export { DrinkBuildRow };
