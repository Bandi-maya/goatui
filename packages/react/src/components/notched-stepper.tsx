"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";

export interface NotchedStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  stops: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  "aria-label": string;
}

/** Tick that swells as the thumb passes near it. */
function Notch({ i, n, pos, on }: { i: number; n: number; pos: MotionValue<number>; on: boolean }) {
  const s = useTransform(pos, (x) => 1 + Math.max(0, 1 - Math.abs(x - i / (n - 1)) * 5) * 1.4);
  return (
    <motion.i
      aria-hidden="true"
      className={cn("absolute top-1/2 h-2 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full", on ? "bg-primary-foreground/70 bg-primary" : "bg-border")}
      style={{ left: `${(i / (n - 1)) * 100}%`, scaleY: s }}
    />
  );
}

/** Stepper whose ticks swell as the thumb nears; release snaps to the nearest stop with a spring overshoot. */
const NotchedStepper = React.forwardRef<HTMLDivElement, NotchedStepperProps>(
  ({ label, stops, value, defaultValue, onValueChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultValue ?? stops[0]);
    const current = value ?? inner;
    const idx = Math.max(0, stops.indexOf(current));
    const last = stops.length - 1;
    const pos = useMotionValue(idx / Math.max(1, last));
    const track = React.useRef<HTMLDivElement>(null);
    const dragging = React.useRef(false);
    const pending = React.useRef(idx);
    const setIdx = (i: number) => {
      const s = stops[Math.max(0, Math.min(last, i))];
      if (s === current) return;
      if (value === undefined) setInner(s);
      onValueChange?.(s);
    };
    const snap = (i: number) => {
      setIdx(i);
      const t = i / Math.max(1, last);
      if (reduce) pos.set(t);
      else animate(pos, t, { type: "spring", stiffness: 520, damping: 15, mass: 0.7 });
    };
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      const t = Math.min(1, Math.max(0, (x - r.left) / r.width));
      pos.stop();
      pos.set(t);
      const i = Math.round(t * last);
      if (i !== pending.current) {
        pending.current = i;
        setIdx(i);
      }
    };
    const left = useTransform(pos, (x) => `${x * 100}%`);
    return (
      <div ref={ref} className={cn("w-full max-w-xs", className)} {...props}>
        {label && (
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-sm font-medium text-foreground">{label}</span>
            <output className="text-sm text-muted-foreground">{stops[idx]}</output>
          </div>
        )}
        <div
          ref={track}
          className="relative h-11 touch-none"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            dragging.current = true;
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons && dragging.current) fromX(e.clientX);
          }}
          onPointerUp={() => {
            if (dragging.current) snap(pending.current);
            dragging.current = false;
          }}
          onPointerCancel={() => {
            if (dragging.current) snap(pending.current);
            dragging.current = false;
          }}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" style={{ width: left }} />
          {stops.map((s, i) => (
            <Notch key={s} i={i} n={stops.length} pos={pos} on={i <= idx} />
          ))}
          <motion.button
            type="button"
            role="slider"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={last}
            aria-valuenow={idx}
            aria-valuetext={stops[idx]}
            className="absolute top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full border-2 border-primary bg-background shadow-sm after:absolute after:-inset-3 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            style={{ left }}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              const n = idx + (e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1);
              pending.current = Math.max(0, Math.min(last, n));
              snap(pending.current);
            }}
          />
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted-foreground" aria-hidden="true">
          {stops.map((s, i) => (
            <span key={s} className={cn(i === idx && "font-semibold text-foreground")}>
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }
);
NotchedStepper.displayName = "NotchedStepper";

export { NotchedStepper };
