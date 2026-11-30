"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface ZoomBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Zoom as a percent. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (percent: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Called when Fit is pressed. */
  onFit?: () => void;
}

const b = "inline-flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-medium text-foreground transition-[background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 [@media(hover:hover)]:hover:bg-muted";

/** Canvas zoom controls: minus, a percent readout that resets to 100, plus, and Fit. Steps clamp to the range and the ends disable. */
const ZoomBar = React.forwardRef<HTMLDivElement, ZoomBarProps>(({ value, defaultValue = 100, onValueChange, min = 10, max = 400, step = 25, onFit, className, ...props }, ref) => {
  const [v, setV] = useControllable<number>(value, defaultValue, onValueChange);
  const go = (n: number) => setV(Math.min(Math.max(n, min), max));
  const ic = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, "aria-hidden": true };
  return (
    <div ref={ref} role="group" aria-label="Zoom" className={cn("inline-flex max-w-full items-center gap-0.5 rounded-full border border-border bg-card p-1", className)} {...props}>
      <button type="button" aria-label="Zoom out" disabled={v <= min} onClick={() => go(v - step)} className={b}><svg {...ic}><path d="M3.500 8h9" /></svg></button>
      <button type="button" aria-label={"Zoom " + v + " percent. Reset to 100"} onClick={() => go(100)} className={cn(b, "w-16 tabular-nums")}>{v}%</button>
      <button type="button" aria-label="Zoom in" disabled={v >= max} onClick={() => go(v + step)} className={b}><svg {...ic}><path d="M3.500 8h9M8 3.500v9" /></svg></button>
      <button type="button" onClick={onFit} className={b}>Fit</button>
      <span role="status" className="sr-only">{"Zoom " + v + " percent"}</span>
    </div>
  );
});
ZoomBar.displayName = "ZoomBar";
export { ZoomBar };
