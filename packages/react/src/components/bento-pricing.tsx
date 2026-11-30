"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BENTO_TILE, BENTO_SPRING, BentoTickIcon } from "./bento-shared";

export interface BentoPricingPlan {
  name: string;
  monthly: number;
  yearly: number;
  blurb: string;
  points: string[];
  featured?: boolean;
  /** Badge text on the featured plan. */
  featuredLabel?: string;
  /** CTA label; defaults to "Copy free" for a 0-price plan, else "Start trial". */
  cta?: string;
  onCta?: () => void;
}

export interface BentoPricingProps extends React.ComponentPropsWithoutRef<"section"> {
  plans?: BentoPricingPlan[];
  /** Controlled billing period. */
  yearly?: boolean;
  defaultYearly?: boolean;
  onYearlyChange?: (yearly: boolean) => void;
  /** Savings badge next to "Yearly". Pass null to hide. */
  yearlyBadge?: React.ReactNode;
  currency?: string;
}

const DEFAULT_PLANS: BentoPricingPlan[] = [
  { name: "Starter", monthly: 0, yearly: 0, blurb: "For weekend projects.", points: ["All 557 components", "MIT, copy and go", "Community Discord"], featured: false },
  { name: "Pro", monthly: 8, yearly: 6, blurb: "For shipping weekly.", points: ["Everything in Starter", "New packs first", "Theming recipes"], featured: true },
  { name: "Team", monthly: 24, yearly: 19, blurb: "For design systems.", points: ["Everything in Pro", "Shared token sets", "Priority reviews"], featured: false },
];

/** Pricing bento: plan tiles with an animated monthly/yearly toggle. */
const BentoPricing = React.forwardRef<HTMLElement, BentoPricingProps>(
  ({ plans = DEFAULT_PLANS, yearly, defaultYearly = false, onYearlyChange, yearlyBadge = <span className="font-bold text-primary">-25%</span>, currency = "$", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultYearly);
    const isYearly = yearly ?? inner;
    const setYearly = (v: boolean) => {
      if (yearly === undefined) setInner(v);
      onYearlyChange?.(v);
    };
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Pricing bento" {...props}>
        <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold">
          <span className={isYearly ? "text-muted-foreground" : "text-foreground"}>Monthly</span>
          <button
            type="button"
            role="switch"
            aria-checked={isYearly}
            aria-label="Bill yearly"
            onClick={() => setYearly(!isYearly)}
            className={cn("relative h-6 w-11 rounded-full transition-colors", isYearly ? "bg-primary" : "bg-muted")}
          >
            <motion.span
              layout
              transition={reduce ? { duration: 0 } : (BENTO_SPRING as never)}
              className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-card shadow", isYearly ? "right-0.5" : "left-0.5")}
            />
          </button>
          <span className={isYearly ? "text-foreground" : "text-muted-foreground"}>Yearly {yearlyBadge}</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={cn(BENTO_TILE, "flex flex-col gap-3 p-4 sm:p-5", p.featured && "ring-2 ring-primary")}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-foreground">{p.name}</h3>
                {p.featured && (
                  <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
                    {p.featuredLabel ?? "Most copied"}
                  </span>
                )}
              </div>
              <div className="flex items-end gap-1">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={isYearly ? "y" : "m"}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.18, ease: "easeOut" }}
                    className="text-3xl font-black tracking-tight tabular-nums text-foreground"
                  >
                    {currency}{isYearly ? p.yearly : p.monthly}
                  </motion.span>
                </AnimatePresence>
                <span className="pb-1 text-xs text-muted-foreground">/ mo</span>
              </div>
              <p className="text-xs text-muted-foreground">{p.blurb}</p>
              <ul className="flex flex-col gap-1.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-xs text-foreground">
                    <BentoTickIcon size={14} className="mt-0.5 shrink-0 text-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={p.onCta}
                className={cn(
                  "mt-auto rounded-md px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90",
                  p.featured ? "bg-primary text-primary-foreground" : "border border-border bg-card text-foreground"
                )}
              >
                {p.cta ?? (p.monthly === 0 ? "Copy free" : "Start trial")}
              </button>
            </div>
          ))}
        </div>
      </section>
    );
  }
);
BentoPricing.displayName = "BentoPricing";

export { BentoPricing };
