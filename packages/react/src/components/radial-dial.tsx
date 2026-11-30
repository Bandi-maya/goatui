"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface RadialDialProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  formatValue?: (value: number) => string;
  "aria-label": string;
}

/** 270-degree rotary dial: drag around the arc or use arrow keys; the hand and arc chase with a spring. */
const RadialDial = React.forwardRef<HTMLDivElement, RadialDialProps>(
  ({ label, value, defaultValue, onValueChange, min = 16, max = 30, step = 0.5, unit = "°C", formatValue = (v) => v.toFixed(1), className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? min);
    const v = clamp(value ?? inner, min, max);
    const t = (v - min) / (max - min);
    const box = React.useRef<HTMLDivElement>(null);
    const down = React.useRef(false);
    const prev = React.useRef(t);
    const reduce = useReducedMotion();
    const set = (n: number) => {
      const next = clamp(Math.round((n - min) / step) * step + min, min, max);
      if (next === v) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const setFromPointer = (e: React.PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const a = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
      let nt: number;
      if (Math.abs(a) > 135) nt = prev.current > 0.5 ? 1 : 0;
      else nt = (a + 135) / 270;
      prev.current = nt;
      set(min + nt * (max - min));
    };
    const pt = (a: number, r: number) => {
      const rad = (a * Math.PI) / 180;
      return `${(110 + r * Math.sin(rad)).toFixed(2)} ${(110 - r * Math.cos(rad)).toFixed(2)}`;
    };
    const arc = `M ${pt(-135, 84)} A 84 84 0 1 1 ${pt(135, 84)}`;
    const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 300, damping: 28 } as const);
    return (
      <div ref={ref} className={cn("w-full max-w-[220px]", className)} {...props}>
        <div
          ref={box}
          className="relative aspect-square w-full touch-none select-none"
          onPointerDown={(e) => {
            down.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            setFromPointer(e);
          }}
          onPointerMove={(e) => down.current && setFromPointer(e)}
          onPointerUp={() => (down.current = false)}
          onPointerCancel={() => (down.current = false)}
        >
          <svg viewBox="0 0 220 220" className="absolute inset-0" aria-hidden="true">
            {Array.from({ length: 29 }, (_, i) => {
              const a = -135 + (i * 270) / 28;
              const big = i % 7 === 0;
              const [x1, y1] = pt(a, 96).split(" ");
              const [x2, y2] = pt(a, big ? 106 : 102).split(" ");
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={cn("stroke-muted-foreground/40", big ? "stroke-[2.5]" : "stroke-[1.5]")} />;
            })}
            <path d={arc} pathLength={1} fill="none" className="stroke-border" strokeWidth={6} strokeLinecap="round" strokeDasharray="1" strokeDashoffset={0} />
            <motion.path
              d={arc}
              pathLength={1}
              fill="none"
              className="stroke-primary"
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray="1"
              initial={false}
              animate={{ strokeDashoffset: 1 - t }}
              transition={spring}
            />
          </svg>
          <motion.div className="absolute inset-0" initial={false} animate={{ rotate: t * 270 - 135 }} transition={spring} aria-hidden="true">
            <i className="absolute left-1/2 top-[7%] block h-[16%] w-[3px] -translate-x-1/2 rounded-full bg-primary" />
          </motion.div>
          <div
            className="absolute left-1/2 top-1/2 flex h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-border bg-card text-center shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            role="slider"
            tabIndex={0}
            aria-label={ariaLabel}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={v}
            aria-valuetext={`${formatValue(v)} ${unit}`}
            onKeyDown={(e) => {
              const big = step * 4;
              const map: Record<string, number> = { ArrowRight: v + step, ArrowUp: v + step, ArrowLeft: v - step, ArrowDown: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max };
              if (!(e.key in map)) return;
              e.preventDefault();
              set(map[e.key]);
            }}
          >
            {label && <span className="text-[11px] font-medium text-muted-foreground">{label}</span>}
            <output className="text-xl font-bold tabular-nums text-foreground">
              {formatValue(v)}
              <sup className="ml-0.5 text-xs font-semibold text-muted-foreground">{unit}</sup>
            </output>
          </div>
        </div>
      </div>
    );
  }
);
RadialDial.displayName = "RadialDial";

export { RadialDial };
