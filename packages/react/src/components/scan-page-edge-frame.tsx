"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EdgeInsets { top: number; right: number; bottom: number; left: number }

export interface ScanPageEdgeFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Page label under the thumbnail, for example Page 2. */
  label: string;
  /** Crop edges in percent of the page, from 0 to 40. */
  value?: EdgeInsets;
  defaultValue?: EdgeInsets;
  onValueChange?: (insets: EdgeInsets) => void;
  /** Step in percent for each key press. */
  step?: number;
}

const EDGES = ["top", "right", "bottom", "left"] as const;
const clamp = (n: number) => Math.max(0, Math.min(40, n));

/** A scanned page thumbnail with four edge handles. Each handle is a slider: the arrow key pointing into the page trims that edge more. The cropped area is outlined with a dashed line and the amounts are written under the page. The page itself is drawn as lines of text, with no image needed. */
const ScanPageEdgeFrame = React.forwardRef<HTMLDivElement, ScanPageEdgeFrameProps>(({ label, value, defaultValue = { top: 0, right: 0, bottom: 0, left: 0 }, onValueChange, step = 2, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<EdgeInsets>(defaultValue), v = value ?? inner;
  const set = (e: (typeof EDGES)[number], n: number) => { const next = { ...v, [e]: clamp(n) }; setInner(next); onValueChange?.(next); };
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="relative mx-auto h-40 w-32 rounded-sm border-2 border-foreground bg-muted">
        <div aria-hidden className="absolute inset-3 flex flex-col gap-1.5">{[90, 100, 70, 95, 60, 85, 40].map((w, i) => <span key={i} className="h-1 rounded-sm bg-muted-foreground/50" style={{ width: `${w}%` }} />)}</div>
        <div aria-hidden className="absolute border-2 border-dashed border-foreground" style={{ top: `${v.top}%`, right: `${v.right}%`, bottom: `${v.bottom}%`, left: `${v.left}%` }} />
        {EDGES.map((e) => {
          const pos = e === "top" ? { top: `${v.top}%`, left: "50%", transform: "translate(-50%,-50%)" } : e === "bottom" ? { bottom: `${v.bottom}%`, left: "50%", transform: "translate(-50%,50%)" } : e === "left" ? { left: `${v.left}%`, top: "50%", transform: "translate(-50%,-50%)" } : { right: `${v.right}%`, top: "50%", transform: "translate(50%,-50%)" };
          return <div key={e} role="slider" tabIndex={0} aria-label={`${e[0].toUpperCase()}${e.slice(1)} edge`} aria-valuemin={0} aria-valuemax={40} aria-valuenow={v[e]} aria-valuetext={`${v[e]} percent trimmed`} onKeyDown={(k) => { const inward = { top: "ArrowDown", bottom: "ArrowUp", left: "ArrowRight", right: "ArrowLeft" }[e], outward = { top: "ArrowUp", bottom: "ArrowDown", left: "ArrowLeft", right: "ArrowRight" }[e]; if (k.key !== inward && k.key !== outward) return; k.preventDefault(); set(e, v[e] + (k.key === inward ? step : -step)); }} className="absolute flex h-5 w-5 items-center justify-center rounded-md border-2 border-foreground bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" style={pos}><span aria-hidden className="h-1.5 w-1.5 rounded-sm bg-foreground" /></div>;
        })}
      </div>
      <p className="mt-2 text-center text-sm font-semibold text-foreground">{label}</p>
      <p className="text-center text-xs tabular-nums text-muted-foreground">Trim T {v.top}% R {v.right}% B {v.bottom}% L {v.left}%</p>
    </div>
  );
});
ScanPageEdgeFrame.displayName = "ScanPageEdgeFrame";

export { ScanPageEdgeFrame };
