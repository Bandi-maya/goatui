"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface XYValue {
  x: number;
  y: number;
}

export interface XYPadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: XYValue;
  defaultValue?: XYValue;
  onValueChange?: (value: XYValue) => void;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  /** Points the handle gently snaps to, e.g. [{x:0,y:0}] for the centre. */
  magnets?: readonly XYValue[];
  /** Snap distance for magnets. Default 2. */
  magnetRadius?: number;
  label?: string;
  axisLabels?: { left?: string; right?: string; up?: string; down?: string };
  formatValue?: (value: XYValue) => string;
  "aria-label": string;
}

/** Two values on one pad: drag a crosshair in 2D instead of two 1D sliders. */
const XYPad = React.forwardRef<HTMLDivElement, XYPadProps>(
  (
    {
      value,
      defaultValue = { x: 0, y: 0 },
      onValueChange,
      xMin = -100,
      xMax = 100,
      yMin = -100,
      yMax = 100,
      magnets = [{ x: 0, y: 0 }],
      magnetRadius = 2,
      label,
      axisLabels,
      formatValue = (p) => `x ${p.x}, y ${p.y}`,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultValue);
    const pt = value ?? inner;
    const [drag, setDrag] = React.useState(false);
    const pad = React.useRef<HTMLDivElement>(null);
    const applyMagnets = (p: XYValue): XYValue => {
      for (const m of magnets) {
        if (Math.abs(p.x - m.x) <= magnetRadius && Math.abs(p.y - m.y) <= magnetRadius) return { ...m };
      }
      return p;
    };
    const set = (p: XYValue, magnetize = true) => {
      const n = { x: clamp(Math.round(p.x), xMin, xMax), y: clamp(Math.round(p.y), yMin, yMax) };
      const s = magnetize ? applyMagnets(n) : n;
      if (value === undefined) setInner(s);
      if (s.x !== pt.x || s.y !== pt.y) onValueChange?.(s);
    };
    const fromEvent = (e: { clientX: number; clientY: number }) => {
      const r = pad.current?.getBoundingClientRect();
      if (!r) return;
      const tx = clamp((e.clientX - r.left) / r.width, 0, 1);
      const ty = clamp((e.clientY - r.top) / r.height, 0, 1);
      set({ x: xMin + tx * (xMax - xMin), y: yMin + (1 - ty) * (yMax - yMin) });
    };
    const px = ((pt.x - xMin) / (xMax - xMin)) * 100;
    const py = (1 - (pt.y - yMin) / (yMax - yMin)) * 100;
    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label ?? ariaLabel}</span>
          <span className="text-sm font-semibold tabular-nums text-foreground">{formatValue(pt)}</span>
        </div>
        <div
          ref={pad}
          className="relative h-48 cursor-crosshair touch-none rounded-lg border border-border bg-muted/40"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDrag(true);
            fromEvent(e);
          }}
          onPointerMove={(e) => drag && fromEvent(e)}
          onPointerUp={() => setDrag(false)}
          onPointerCancel={() => setDrag(false)}
        >
          {magnets.map((m, i) => {
            const mx = ((m.x - xMin) / (xMax - xMin)) * 100;
            const my = (1 - (m.y - yMin) / (yMax - yMin)) * 100;
            return (
              <React.Fragment key={i}>
                <span className="absolute inset-y-0 w-px bg-muted-foreground/30" style={{ left: `${mx}%` }} aria-hidden="true" />
                <span className="absolute inset-x-0 h-px bg-muted-foreground/30" style={{ top: `${my}%` }} aria-hidden="true" />
              </React.Fragment>
            );
          })}
          <span className="absolute inset-y-0 w-px bg-primary/40" style={{ left: `${px}%` }} aria-hidden="true" />
          <span className="absolute inset-x-0 h-px bg-primary/40" style={{ top: `${py}%` }} aria-hidden="true" />
          {axisLabels?.up && <span className="absolute left-1/2 top-1 -translate-x-1/2 text-[10px] text-muted-foreground">{axisLabels.up}</span>}
          {axisLabels?.down && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground">{axisLabels.down}</span>}
          {axisLabels?.left && <span className="absolute left-1 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{axisLabels.left}</span>}
          {axisLabels?.right && <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground">{axisLabels.right}</span>}
          <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${px}%`, top: `${py}%` }}>
            <button
              type="button"
              aria-label={ariaLabel}
              aria-valuetext={formatValue(pt)}
              className="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onKeyDown={(e) => {
                const d = e.shiftKey ? 10 : 1;
                const map: Record<string, XYValue> = {
                  ArrowLeft: { x: pt.x - d, y: pt.y },
                  ArrowRight: { x: pt.x + d, y: pt.y },
                  ArrowUp: { x: pt.x, y: pt.y + d },
                  ArrowDown: { x: pt.x, y: pt.y - d },
                  Home: magnets[0] ?? { x: 0, y: 0 },
                };
                if (!(e.key in map)) return;
                e.preventDefault();
                set(map[e.key], false);
              }}
            >
              <motion.span
                className="block h-5 w-5 rounded-full border-2 border-primary bg-card shadow"
                animate={{ scale: drag && !reduce ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 28 }}
              />
            </button>
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Drag the dot or use arrow keys. Shift steps by 10, Home centres both axes.</p>
      </div>
    );
  }
);
XYPad.displayName = "XYPad";

export { XYPad };
