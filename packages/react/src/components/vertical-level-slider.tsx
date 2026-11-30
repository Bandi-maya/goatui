"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VerticalLevelSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Label, for example Brightness. */
  label: string;
  value?: number;
  defaultValue?: number;
  /** 0 to 100 by default. */
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number) => void;
}

/** A tall level slider for brightness or volume. Drag the bar or use the up and down arrow keys, Page keys, Home and End. The fill rises from the bottom and the percent is written under it. It is a real slider role with value text. */
const VerticalLevelSlider = React.forwardRef<HTMLDivElement, VerticalLevelSliderProps>(({ label, value, defaultValue = 50, min = 0, max = 100, step = 5, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), v = value ?? inner, track = React.useRef<HTMLDivElement>(null);
  const set = (n: number) => { const c = Math.max(min, Math.min(max, Math.round(n / step) * step)); setInner(c); onValueChange?.(c); };
  const fromY = (y: number) => { const r = track.current!.getBoundingClientRect(); set(min + (1 - (y - r.top) / r.height) * (max - min)); };
  const pct = ((v - min) / (max - min)) * 100;
  return (
    <div ref={ref} className={cn("flex w-16 flex-col items-center gap-1", className)} {...props}>
      <div ref={track} role="slider" tabIndex={0} aria-label={label} aria-orientation="vertical" aria-valuemin={min} aria-valuemax={max} aria-valuenow={v} aria-valuetext={`${Math.round(pct)} percent`}
        onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId); fromY(e.clientY); }}
        onPointerMove={(e) => { if (e.buttons === 1) fromY(e.clientY); }}
        onKeyDown={(e) => { const k = e.key; if (k === "ArrowUp" || k === "ArrowRight") set(v + step); else if (k === "ArrowDown" || k === "ArrowLeft") set(v - step); else if (k === "PageUp") set(v + step * 4); else if (k === "PageDown") set(v - step * 4); else if (k === "Home") set(min); else if (k === "End") set(max); else return; e.preventDefault(); }}
        className="relative h-40 w-14 cursor-pointer touch-none overflow-hidden rounded-md border-2 border-foreground bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <div aria-hidden className="absolute inset-x-0 bottom-0 bg-foreground transition-[height] duration-150 ease-out motion-reduce:transition-none" style={{ height: `${pct}%` }} />
      </div>
      <p className="text-sm font-semibold tabular-nums text-foreground" aria-hidden>{Math.round(pct)}%</p>
      <p className="text-xs text-muted-foreground" aria-hidden>{label}</p>
    </div>
  );
});
VerticalLevelSlider.displayName = "VerticalLevelSlider";

export { VerticalLevelSlider };
