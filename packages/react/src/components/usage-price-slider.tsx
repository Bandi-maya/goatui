"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface UsagePriceTier {
  /** Units covered by this tier (cumulative ceiling). */
  upTo: number;
  /** Price per unit inside this tier. */
  perUnit: number;
}

export interface UsagePriceSliderProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  sub?: string;
  unitLabel?: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (units: number) => void;
  /** Volume tiers walked in order; the last tier's perUnit covers the remainder. */
  tiers: UsagePriceTier[];
  currency?: string;
  periodLabel?: string;
}

/** Usage-based price slider: drag for units, the monthly price follows the volume tiers. */
const UsagePriceSlider = React.forwardRef<HTMLElement, UsagePriceSliderProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      title,
      sub,
      unitLabel = "units",
      min = 0,
      max = 1000,
      step = 10,
      value,
      defaultValue,
      onValueChange,
      tiers,
      currency = "$",
      periodLabel = "/ mo",
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue ?? min);
    const units = value ?? inner;
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const clamp = (n: number) => Math.max(min, Math.min(max, Math.round(n / step) * step));
    const set = (n: number) => {
      const v = clamp(n);
      if (v === units) return;
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      set(min + ((x - r.left) / r.width) * (max - min));
    };
    const price = React.useMemo(() => {
      let rest = units;
      let total = 0;
      let prev = 0;
      for (const t of tiers) {
        const chunk = Math.max(0, Math.min(rest, t.upTo - prev));
        total += chunk * t.perUnit;
        rest -= chunk;
        prev = t.upTo;
        if (rest <= 0) break;
      }
      if (rest > 0 && tiers.length > 0) total += rest * tiers[tiers.length - 1].perUnit;
      return total;
    }, [units, tiers]);
    const pct = max === min ? 0 : ((units - min) / (max - min)) * 100;
    const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 420, damping: 34 } as const);
    const fmt = (n: number) => `${currency}${n % 1 === 0 ? n.toLocaleString() : n.toFixed(2)}`;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
          {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
          <div className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm text-muted-foreground">
                <span className="font-semibold tabular-nums text-foreground">{units.toLocaleString()}</span> {unitLabel}
              </span>
              <span aria-live="polite" className="text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl">
                {fmt(price)}
                <span className="text-xs font-normal text-muted-foreground"> {periodLabel}</span>
              </span>
            </div>
            <div
              ref={track}
              className="relative mt-4 h-11 touch-none"
              onPointerDown={(e) => {
                (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                fromX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (e.buttons) fromX(e.clientX);
              }}
            >
              <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
              <motion.div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" initial={false} animate={{ width: `${pct}%` }} transition={spring} />
              <motion.button
                type="button"
                role="slider"
                aria-label={ariaLabel}
                aria-valuemin={min}
                aria-valuemax={max}
                aria-valuenow={units}
                aria-valuetext={`${units} ${unitLabel}, ${fmt(price)} ${periodLabel}`}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    e.preventDefault();
                    set(units + step);
                  }
                  if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    e.preventDefault();
                    set(units - step);
                  }
                }}
                className="absolute top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full border-2 border-primary bg-background shadow-sm after:absolute after:-inset-3 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                initial={false}
                animate={{ left: `${pct}%` }}
                transition={spring}
              />
            </div>
            <div className="flex justify-between text-[11px] tabular-nums text-muted-foreground">
              <span>{min.toLocaleString()}</span>
              <span>{max.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
UsagePriceSlider.displayName = "UsagePriceSlider";

export { UsagePriceSlider };
