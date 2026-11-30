"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { clampRange } from "../lib/chart-utils";

export interface BrushRangeSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  min: number;
  max: number;
  value?: [number, number];
  defaultValue?: [number, number];
  onValueChange?: (value: [number, number]) => void;
  /** Keyboard step. Shift is 10x. Default 1. */
  step?: number;
  /** Smallest allowed window. Default step. */
  minSpan?: number;
  /** Text for the thumbs and the readout. Default String. */
  formatValue?: (v: number) => string;
  /** Accessible name. Default "Range". */
  label?: string;
  /** Drawn behind the window, such as a sparkline. */
  children?: React.ReactNode;
}

/** Range brush under a chart. Drag either edge, drag the window to pan, or focus an edge and use arrow keys (Shift for bigger steps, Home and End for the limits). Both edges are sliders. The window cannot shrink below minSpan. */
export function BrushRangeSelector({ min, max, value, defaultValue, onValueChange, step = 1, minSpan, formatValue = String, label = "Range", children, className, ...props }: BrushRangeSelectorProps) {
  const [range, setRange] = useControllable<[number, number]>(value, defaultValue ?? [min, max], onValueChange);
  const span = minSpan ?? step;
  const [a, b] = clampRange(range, min, max, span);
  const track = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{ kind: "a" | "b" | "w"; x: number; a: number; b: number } | null>(null);
  const total = max - min || 1;
  const pct = (v: number) => ((v - min) / total) * 100;
  const commit = (next: [number, number]) => { const c = clampRange(next, min, max, span); if (c[0] !== a || c[1] !== b) setRange(c); };

  const down = (kind: "a" | "b" | "w") => (e: React.PointerEvent) => {
    if (e.button !== 0 && e.button !== undefined) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { kind, x: e.clientX, a, b };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    const w = track.current?.getBoundingClientRect().width || 1;
    const dv = ((e.clientX - d.x) / w) * total;
    const snap = (v: number) => Math.round(v / step) * step;
    if (d.kind === "a") commit([Math.min(snap(d.a + dv), d.b - span), d.b]);
    else if (d.kind === "b") commit([d.a, Math.max(snap(d.b + dv), d.a + span)]);
    else {
      const len = d.b - d.a;
      const na = Math.max(min, Math.min(snap(d.a + dv), max - len));
      commit([na, na + len]);
    }
  };
  const up = () => { drag.current = null; };
  const key = (which: "a" | "b") => (e: React.KeyboardEvent) => {
    const big = e.shiftKey ? 10 : 1;
    let d = 0;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") d = step * big;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") d = -step * big;
    else if (e.key === "Home") { e.preventDefault(); commit(which === "a" ? [min, b] : [a, a + span]); return; }
    else if (e.key === "End") { e.preventDefault(); commit(which === "a" ? [b - span, b] : [a, max]); return; }
    else return;
    e.preventDefault();
    commit(which === "a" ? [Math.min(a + d, b - span), b] : [a, Math.max(b + d, a + span)]);
  };
  const thumb = (which: "a" | "b") => {
    const v = which === "a" ? a : b;
    return (
      <div
        role="slider" tabIndex={0} aria-label={`${label} ${which === "a" ? "start" : "end"}`} aria-valuemin={which === "a" ? min : a + span} aria-valuemax={which === "a" ? b - span : max} aria-valuenow={v} aria-valuetext={formatValue(v)}
        onKeyDown={key(which)} onPointerDown={down(which)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        className="group absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center focus-visible:outline-none"
        style={{ left: `${pct(v)}%` }}
      >
        <span className="h-6 w-2 rounded-full border border-border bg-foreground shadow transition-shadow motion-reduce:transition-none group-focus-visible:ring-2 group-focus-visible:ring-ring" />
      </div>
    );
  };
  return (
    <div className={cn("space-y-1", className)} {...props}>
      <div ref={track} className="relative h-14 select-none overflow-visible rounded-lg border border-border bg-muted">
        {children && <div aria-hidden className="absolute inset-0 overflow-hidden rounded-lg opacity-70">{children}</div>}
        <div data-brush-window onPointerDown={down("w")} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="absolute inset-y-0 cursor-grab touch-none border-x border-primary bg-primary/15 active:cursor-grabbing" style={{ left: `${pct(a)}%`, width: `${pct(b) - pct(a)}%` }} />
        {thumb("a")}
        {thumb("b")}
      </div>
      <p className="flex justify-between text-xs tabular-nums text-muted-foreground"><span>{formatValue(a)}</span><span>{formatValue(b)}</span></p>
    </div>
  );
}
