"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface BillingCycle {
  id: string;
  label: string;
  /** Small pill next to the label, e.g. "Save 20%". */
  badge?: string;
  /** Right-aligned note, e.g. the per-cycle price. */
  note?: string;
}

export interface BillingCycleSwitchProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  "aria-label": string;
  cycles: BillingCycle[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Vertical billing-cycle radio list with a sliding selection bar, badges and price notes. */
const BillingCycleSwitch = React.forwardRef<HTMLElement, BillingCycleSwitchProps>(
  ({ className, "aria-label": ariaLabel, cycles, value, defaultValue, onValueChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? cycles[0]?.id);
    const current = value ?? inner;
    const idx = Math.max(0, cycles.findIndex((c) => c.id === current));
    const reduce = useReducedMotion();
    const pick = (id: string) => {
      if (value === undefined) setInner(id);
      onValueChange?.(id);
    };
    return (
      <div ref={ref as React.Ref<HTMLDivElement>} className={cn("w-full max-w-sm", className)} {...props}>
        <div
          role="radiogroup"
          aria-label={ariaLabel}
          className="relative space-y-1"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowRight") {
              e.preventDefault();
              pick(cycles[Math.min(cycles.length - 1, idx + 1)].id);
            }
            if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
              e.preventDefault();
              pick(cycles[Math.max(0, idx - 1)].id);
            }
          }}
        >
          {cycles.map((c, i) => {
            const active = c.id === current;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={active}
                tabIndex={active ? 0 : -1}
                onClick={() => pick(c.id)}
                className={cn(
                  "relative flex min-h-11 w-full items-center gap-2 rounded-xl border px-4 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "border-primary bg-card" : "border-transparent hover:bg-muted/40"
                )}
              >
                {active && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary"
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
                <span className={cn("min-w-0 flex-1 font-medium", active ? "text-foreground" : "text-muted-foreground")}>{c.label}</span>
                {c.badge && (
                  <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                    {c.badge}
                  </span>
                )}
                {c.note && <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{c.note}</span>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);
BillingCycleSwitch.displayName = "BillingCycleSwitch";

export { BillingCycleSwitch };
