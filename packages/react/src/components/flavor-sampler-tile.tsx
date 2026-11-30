"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FlavorSamplerTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Flavors on offer. */
  flavors: readonly string[];
  /** How many go in the sampler. */
  pick: number;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
}

/** A flavor sampler tile. Pick a set number of flavors from the list, each a toggle button with a tick when chosen. Choices past the limit switch off, and a line counts them (3 of 4 picked). */
const FlavorSamplerTile = React.forwardRef<HTMLDivElement, FlavorSamplerTileProps>(({ flavors, pick, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>([...defaultValue]);
  const v = value ?? inner;
  const toggle = (f: string) => { const n = v.includes(f) ? v.filter((x) => x !== f) : [...v, f]; if (value === undefined) setInner(n); onValueChange?.(n); };
  const full = v.length >= pick;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Build your sampler</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {flavors.map((f) => {
          const on = v.includes(f);
          return <button key={f} type="button" aria-pressed={on} disabled={!on && full} onClick={() => toggle(f)} className={cn("flex min-h-11 items-center gap-1.5 rounded-md border-2 px-3 text-left text-sm font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground", on ? "border-foreground bg-foreground text-background" : "border-foreground text-foreground hover:bg-muted")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{f}</button>;
        })}
      </div>
      <p aria-live="polite" className="mt-3 text-sm tabular-nums text-foreground">{v.length} of {pick} picked{full ? ". Sampler is full" : ""}</p>
    </div>
  );
});
FlavorSamplerTile.displayName = "FlavorSamplerTile";

export { FlavorSamplerTile };
