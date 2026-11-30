"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { IconCheck, SectionHead, useMotionOk } from "../lib/sections";
import { cn } from "../lib/utils";

export interface PricingPlan {
  name: string;
  blurb?: string;
  monthly: number;
  yearly: number;
  features: string[];
  featured?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export interface PricingCardsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  sub?: string;
  plans?: PricingPlan[];
  period?: "monthly" | "yearly";
  defaultPeriod?: "monthly" | "yearly";
  onPeriodChange?: (period: "monthly" | "yearly") => void;
  /** Small print under the period toggle. */
  yearlyNote?: string;
  pricePrefix?: string;
  priceSuffix?: string;
}

/** Tiered pricing cards with a monthly/yearly billing toggle and a featured tier. */
const PricingCards = React.forwardRef<HTMLElement, PricingCardsProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      title,
      sub,
      plans = [],
      period,
      defaultPeriod = "yearly",
      onPeriodChange,
      yearlyNote,
      pricePrefix = "$",
      priceSuffix = "/ user / month",
      ...props
    },
    ref
  ) => {
    const ok = useMotionOk();
    const [inner, setInner] = React.useState<"monthly" | "yearly">(defaultPeriod);
    const active = period ?? inner;
    const yearly = active === "yearly";
    const select = (p: "monthly" | "yearly") => {
      if (period === undefined) setInner(p);
      onPeriodChange?.(p);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <SectionHead title={title} sub={sub} center className="max-w-xl" />
          <div className="mt-6 flex justify-center">
            <div role="group" aria-label="Billing period" className="relative inline-grid grid-cols-2 rounded-full border border-border bg-secondary p-1 text-sm font-medium">
              <span
                aria-hidden="true"
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-card shadow-sm transition-transform duration-200 motion-reduce:transition-none"
                style={{ transform: yearly ? "translateX(100%)" : "translateX(0)" }}
              />
              {(["monthly", "yearly"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={active === p}
                  onClick={() => select(p)}
                  className={cn(
                    "relative z-10 min-h-11 rounded-full px-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active === p ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {p === "monthly" ? "Monthly" : "Yearly"}
                </button>
              ))}
            </div>
          </div>
          {yearlyNote && <p className="mt-2 text-center text-xs text-muted-foreground">{yearlyNote}</p>}
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-stretch">
            {plans.map((p) => {
              const price = yearly ? p.yearly : p.monthly;
              return (
                <motion.article
                  key={p.name}
                  whileHover={ok ? { y: -2 } : undefined}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex flex-col rounded-xl border p-5 shadow-sm sm:p-6",
                    p.featured ? "border-primary bg-primary text-primary-foreground shadow-md lg:-my-3 lg:py-9" : "border-border bg-card text-card-foreground"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold">{p.name}</h3>
                    {p.featured && <span className="rounded-full bg-primary-foreground/15 px-2 py-0.5 text-[11px] font-medium">Most chosen</span>}
                  </div>
                  {p.blurb && <p className={cn("mt-1 text-sm", p.featured ? "text-primary-foreground/80" : "text-muted-foreground")}>{p.blurb}</p>}
                  <p className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">
                      {pricePrefix}
                      {price}
                    </span>
                    <span className={cn("text-sm", p.featured ? "text-primary-foreground/80" : "text-muted-foreground")}>{priceSuffix}</span>
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <IconCheck size={16} className="mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  {p.ctaLabel && (
                    <a
                      href={p.ctaHref ?? "#"}
                      onClick={p.onCtaClick}
                      className={cn(
                        "mt-6 flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        p.featured ? "bg-primary-foreground text-primary" : "bg-foreground text-background"
                      )}
                    >
                      {p.ctaLabel}
                    </a>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);
PricingCards.displayName = "PricingCards";

export { PricingCards };
