"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SpendingSlice {
  id: string;
  label: string;
  amount: number;
  /** Data-driven segment color. */
  color: string;
}

export interface SpendingBreakdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  slices?: SpendingSlice[];
  currency?: string;
  periodLabel?: string;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_SLICES: SpendingSlice[] = [
  { id: "food", label: "Food", amount: 320, color: "hsl(221 83% 53%)" },
  { id: "transport", label: "Transport", amount: 140, color: "hsl(160 84% 39%)" },
  { id: "fun", label: "Fun", amount: 210, color: "hsl(38 92% 50%)" },
  { id: "bills", label: "Bills", amount: 480, color: "hsl(240 30% 55%)" },
];

/** Spending donut with a legend; hover/click a row to spotlight its segment. */
const SpendingBreakdown = React.forwardRef<HTMLDivElement, SpendingBreakdownProps>(
  ({ slices = DEFAULT_SLICES, currency = "$", periodLabel = "This month", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState("");
    const total = slices.reduce((s, x) => s + x.amount, 0);
    const activeSlice = slices.find((s) => s.id === active);

    // Build donut segments
    const R = 40;
    const C = 2 * Math.PI * R;
    let acc = 0;
    const segs = slices.map((s) => {
      const frac = total ? s.amount / total : 0;
      const seg = { ...s, frac, offset: acc };
      acc += frac;
      return seg;
    });

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <h3 className="text-base font-bold">Spending</h3>
        <p className="text-xs text-muted-foreground">{periodLabel}</p>
        <div className="mt-3 flex items-center gap-4">
          <div className="relative h-28 w-28 shrink-0">
            <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90">
              {segs.map((s) => (
                <motion.circle
                  key={s.id}
                  cx="50"
                  cy="50"
                  r={R}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={active === s.id ? 16 : 12}
                  strokeDasharray={`${Math.max(0, s.frac * C - 2)} ${C}`}
                  strokeDashoffset={-s.offset * C}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1, strokeWidth: active === s.id ? 16 : 12 }}
                  transition={reduce ? { duration: 0 } : SPRING}
                  style={{ opacity: active && active !== s.id ? 0.3 : 1 }}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-sm font-bold tabular-nums">
                {currency}
                {(activeSlice ? activeSlice.amount : total).toFixed(0)}
              </span>
              <span className="text-[10px] text-muted-foreground">{activeSlice ? activeSlice.label : "total"}</span>
            </div>
          </div>
          <ul className="min-w-0 flex-1 space-y-1">
            {segs.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={active === s.id}
                  onClick={() => setActive((a) => (a === s.id ? "" : s.id))}
                  className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="min-w-0 flex-1 truncate text-xs font-medium">{s.label}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">{Math.round(s.frac * 100)}%</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
);
SpendingBreakdown.displayName = "SpendingBreakdown";

export { SpendingBreakdown };
