"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AllocationSlice {
  label: string;
  /** Weight; percentages are computed from the total. */
  value: number;
  /** CSS colour; defaults to a primary-token shade by rank. */
  color?: string;
}

export interface AllocationDonutProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  slices: AllocationSlice[];
  /** Big centre label, e.g. total value. */
  centerLabel?: string;
  centerSub?: string;
}

const SHADES = [100, 70, 45, 25, 12];

/** Allocation donut: SVG ring keyed by weight with a shade-ranked legend. */
const AllocationDonut = React.forwardRef<HTMLElement, AllocationDonutProps>(
  ({ className, "aria-label": ariaLabel, title, slices, centerLabel, centerSub, ...props }, ref) => {
    const total = slices.reduce((s, x) => s + x.value, 0) || 1;
    const R = 15.9155; // circumference 100
    let acc = 0;
    const segs = slices.map((s, i) => {
      const pct = (s.value / total) * 100;
      const seg = { ...s, pct, offset: 100 - acc, color: s.color ?? `color-mix(in srgb, var(--color-primary) ${SHADES[Math.min(i, SHADES.length - 1)]}%, transparent)` };
      acc += pct;
      return seg;
    });
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
          <div className={cn("flex flex-col items-center gap-6 sm:flex-row sm:gap-10", title && "mt-6")}>
            <div className="relative size-40 shrink-0 sm:size-48">
              <svg viewBox="0 0 42 42" className="size-full -rotate-90" role="img" aria-label={ariaLabel}>
                <circle cx="21" cy="21" r={R} fill="none" strokeWidth="6" className="stroke-muted" />
                {segs.map((s) => (
                  <circle
                    key={s.label}
                    cx="21"
                    cy="21"
                    r={R}
                    fill="none"
                    strokeWidth="6"
                    strokeDasharray={`${s.pct} ${100 - s.pct}`}
                    strokeDashoffset={s.offset}
                    style={{ stroke: s.color }}
                  />
                ))}
              </svg>
              {(centerLabel || centerSub) && (
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    {centerLabel && <p className="text-lg font-semibold tabular-nums tracking-tight text-foreground sm:text-xl">{centerLabel}</p>}
                    {centerSub && <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{centerSub}</p>}
                  </div>
                </div>
              )}
            </div>
            <ul className="w-full min-w-0 space-y-2">
              {segs.map((s) => (
                <li key={s.label} className="flex items-center gap-2 text-sm">
                  <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ backgroundColor: s.color }} />
                  <span className="min-w-0 flex-1 truncate text-foreground">{s.label}</span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">{s.pct.toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
);
AllocationDonut.displayName = "AllocationDonut";

export { AllocationDonut };
