"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface PlanToggleOption {
  name: string;
  price: string;
  period?: string;
  blurb?: string;
  /** Pill on the option, e.g. a savings note. */
  badge?: string;
}

export interface PlanToggleProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  options: [PlanToggleOption, PlanToggleOption];
  selected?: number;
  defaultSelected?: number;
  onSelectedChange?: (index: number) => void;
}

/** Two-card plan chooser: a radiogroup of plans with a sliding selection ring and badges. */
const PlanToggle = React.forwardRef<HTMLElement, PlanToggleProps>(
  ({ className, "aria-label": ariaLabel, title, options, selected, defaultSelected = 0, onSelectedChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSelected);
    const current = Math.max(0, Math.min(1, selected ?? inner));
    const reduce = useReducedMotion();
    const pick = (i: number) => {
      if (selected === undefined) setInner(i);
      onSelectedChange?.(i);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-center text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
          <div
            role="radiogroup"
            aria-label={ariaLabel}
            className={cn("grid grid-cols-2 gap-3", title && "mt-6")}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                pick(current === 0 ? 1 : 0);
              }
            }}
          >
            {options.map((o, i) => {
              const active = i === current;
              return (
                <button
                  key={o.name}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => pick(i)}
                  className={cn(
                    "relative min-h-11 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "border-primary bg-card" : "border-border bg-card hover:bg-muted/40"
                  )}
                >
                  {active && (
                    <motion.span
                      aria-hidden
                      layoutId={undefined}
                      className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-primary"
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  {o.badge && (
                    <span className="absolute -top-2.5 left-3 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                      {o.badge}
                    </span>
                  )}
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">{o.name}</span>
                    {active && <IconCheck size={16} className="shrink-0 text-primary" />}
                  </span>
                  <span className="mt-1 block text-lg font-semibold tabular-nums tracking-tight text-foreground">
                    {o.price}
                    {o.period && <span className="text-xs font-normal text-muted-foreground"> {o.period}</span>}
                  </span>
                  {o.blurb && <span className="mt-1 block text-xs text-muted-foreground">{o.blurb}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);
PlanToggle.displayName = "PlanToggle";

export { PlanToggle };
