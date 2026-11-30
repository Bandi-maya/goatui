"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GridSnapValue { snap: boolean; size: number }
export interface GridSnapToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  sizes?: number[];
  value?: GridSnapValue;
  defaultValue?: GridSnapValue;
  onValueChange?: (value: GridSnapValue) => void;
}

/** A snap-to-grid switch with grid size chips. Turning snap off disables the sizes, since they have no effect. */
const GridSnapToggle = React.forwardRef<HTMLDivElement, GridSnapToggleProps>(({ sizes = [8, 16, 32], value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<GridSnapValue>(defaultValue ?? { snap: true, size: sizes[1] ?? sizes[0] });
  const v = value ?? inner;
  const set = (p: Partial<GridSnapValue>) => { const n = { ...v, ...p }; if (value === undefined) setInner(n); onValueChange?.(n); };
  return (
    <div ref={ref} className={cn("w-72 max-w-full rounded-2xl border border-border bg-card p-3", className)} {...props}>
      <button type="button" role="switch" aria-checked={v.snap} onClick={() => set({ snap: !v.snap })} className="flex h-11 w-full items-center justify-between gap-3 rounded-full px-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        Snap to grid
        <span aria-hidden className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", v.snap ? "bg-primary" : "bg-muted")}><span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-background shadow transition-[left] duration-150", v.snap ? "left-[22px]" : "left-0.5")} /></span>
      </button>
      <div role="radiogroup" aria-label="Grid size" className="mt-2 flex gap-1.5">
        {sizes.map((s) => <button key={s} type="button" role="radio" aria-checked={v.size === s} disabled={!v.snap} onClick={() => set({ size: s })} className={cn("inline-flex h-11 min-w-0 flex-1 items-center justify-center rounded-full border text-sm tabular-nums transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40", v.size === s ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground")}>{s}px</button>)}
      </div>
    </div>
  );
});
GridSnapToggle.displayName = "GridSnapToggle";
export { GridSnapToggle };
