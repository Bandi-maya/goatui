"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const ITEM = 36;

function WheelItem({ i, pos, label }: { i: number; pos: MotionValue<number>; label: string }) {
  const ang = useTransform(pos, (p) => clamp((i - p) * 0.5, -1.4, 1.4));
  const y = useTransform(ang, (a) => 72 * Math.sin(a));
  const rotateX = useTransform(ang, (a) => (-a * 180) / Math.PI);
  const opacity = useTransform(ang, (a) => Math.pow(Math.cos(a), 3));
  return (
    <motion.li className="absolute inset-x-0 top-1/2 -mt-4 flex h-8 items-center justify-center text-base tabular-nums text-foreground" style={{ y, rotateX, opacity }}>
      {label}
    </motion.li>
  );
}

interface WheelProps {
  items: readonly string[];
  value: number;
  onChange: (n: number) => void;
  label: string;
}

function Wheel({ items, value, onChange, label }: WheelProps) {
  const reduce = useReducedMotion();
  const pos = useMotionValue(value);
  const st = React.useRef<{ y: number; p: number; t: number; v: number } | null>(null);
  const lock = React.useRef(0);
  const n = items.length;
  const settle = (to: number) => {
    onChange(to);
    if (reduce) pos.set(to);
    else animate(pos, to, { type: "spring", stiffness: 300, damping: 26 });
  };
  React.useEffect(() => {
    if (!st.current) pos.jump(value);
  }, [value, pos]);
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      <div
        className="relative h-32 w-16 cursor-grab touch-none select-none rounded-lg border border-border bg-card active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [perspective:400px]"
        tabIndex={0}
        role="slider"
        aria-orientation="vertical"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={n - 1}
        aria-valuenow={value}
        aria-valuetext={items[value]}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp") {
            e.preventDefault();
            settle(Math.max(0, value - 1));
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            settle(Math.min(n - 1, value + 1));
          } else if (e.key === "Home") {
            e.preventDefault();
            settle(0);
          } else if (e.key === "End") {
            e.preventDefault();
            settle(n - 1);
          }
        }}
        onWheel={(e) => {
          const now = performance.now();
          if (Math.abs(e.deltaY) < 8 || now - lock.current < 90) return;
          lock.current = now;
          settle(clamp(value + Math.sign(e.deltaY), 0, n - 1));
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          pos.stop();
          st.current = { y: e.clientY, p: pos.get(), t: performance.now(), v: 0 };
        }}
        onPointerMove={(e) => {
          const s = st.current;
          if (!s) return;
          const np = clamp(s.p - (e.clientY - s.y) / ITEM, -0.45, n - 1 + 0.45);
          const now = performance.now();
          s.v = (np - pos.get()) / Math.max(1, now - s.t);
          s.t = now;
          pos.set(np);
        }}
        onPointerUp={() => {
          const s = st.current;
          st.current = null;
          if (s) settle(clamp(Math.round(pos.get() + s.v * 180), 0, n - 1));
        }}
        onPointerCancel={() => {
          st.current = null;
          settle(value);
        }}
      >
        <span className="pointer-events-none absolute inset-x-1 top-1/2 h-8 -translate-y-1/2 rounded-md bg-accent" aria-hidden="true" />
        <ul aria-hidden="true" className="absolute inset-0">
          {items.map((it, i) => (
            <WheelItem key={it} i={i} pos={pos} label={it} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export interface TimeValue {
  /** 1-12 */
  hour: number;
  /** 0-59 */
  minute: number;
  period: "AM" | "PM";
}

export interface TimeWheelsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: TimeValue;
  defaultValue?: TimeValue;
  onChange?: (value: TimeValue) => void;
  "aria-label"?: string;
}

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1));
const MINS = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));
const PERIODS = ["AM", "PM"] as const;

/** Three spinning drums with flick inertia and rubber-band ends, for picking a 12-hour time. */
const TimeWheels = React.forwardRef<HTMLDivElement, TimeWheelsProps>(
  ({ value, defaultValue = { hour: 7, minute: 30, period: "AM" }, onChange, className, "aria-label": ariaLabel = "Time", ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const v = value ?? inner;
    const set = (next: TimeValue) => {
      if (value === undefined) setInner(next);
      onChange?.(next);
    };
    const hi = clamp(v.hour - 1, 0, 11);
    const mi = clamp(Math.round(v.minute / 5), 0, 11);
    const pi = v.period === "PM" ? 1 : 0;
    return (
      <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{ariaLabel}</span>
          <output className="text-lg font-semibold tabular-nums text-foreground">
            {HOURS[hi]}:{MINS[mi]} <small className="text-xs font-normal text-muted-foreground">{PERIODS[pi]}</small>
          </output>
        </div>
        <div className="flex justify-around">
          <Wheel label="Hour" items={HOURS} value={hi} onChange={(n) => set({ ...v, hour: n + 1 })} />
          <Wheel label="Minute" items={MINS} value={mi} onChange={(n) => set({ ...v, minute: n * 5 })} />
          <Wheel label="Period" items={PERIODS} value={pi} onChange={(n) => set({ ...v, period: PERIODS[n] })} />
        </div>
      </div>
    );
  }
);
TimeWheels.displayName = "TimeWheels";

export { TimeWheels };
