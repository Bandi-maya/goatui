"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassPricingCardProps extends Omit<GlassPanelProps, "children" | "onSelect"> {
  plan: string;
  badge?: string;
  /** Price per seat per month when billed monthly. */
  monthly: number;
  /** Price per seat per month when billed yearly. */
  yearly: number;
  currency?: string;
  features: readonly string[];
  ctaLabel?: string;
  /** Called with the chosen billing period when the call to action is pressed. */
  onSelect?: (billing: "monthly" | "yearly") => void;
  defaultYearly?: boolean;
}

/** Pricing card on a liquid glass lens with a working billing switch. */
const GlassPricingCard = React.forwardRef<HTMLDivElement, GlassPricingCardProps>(
  ({ plan, badge, monthly, yearly, currency = "$", features, ctaLabel = "Start free trial", onSelect, defaultYearly = true, height = 400, className, ...props }, ref) => {
    const [isYearly, setYearly] = React.useState(defaultYearly);
    const price = isYearly ? yearly : monthly;
    const save = monthly > 0 ? Math.round((1 - yearly / monthly) * 100) : 0;
    return (
      <GlassPanel ref={ref} height={height} className={cn("max-w-sm", className)} {...props}>
        <div className="w-full text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">{plan}</span>
            {badge && <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">{badge}</span>}
          </div>
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className="text-4xl font-semibold tabular-nums">{currency}{price}</span>
            <span className="text-xs text-white/80">/ seat / month{isYearly ? ", billed yearly" : ""}</span>
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={isYearly}
            onClick={() => setYearly((v) => !v)}
            className="mt-2 flex min-h-11 items-center gap-3 rounded-lg text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden="true" className={cn("relative h-6 w-10 rounded-full transition-colors", isYearly ? "bg-white" : "bg-white/30")}>
              <span className={cn("absolute top-0.5 size-5 rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none", isYearly ? "translate-x-[18px] bg-black" : "translate-x-0.5 bg-white")} />
            </span>
            <span>
              Yearly billing{save > 0 && <em className="ml-1 not-italic text-white/80">save {save}%</em>}
            </span>
          </button>
          <ul className="mt-2 space-y-1 text-sm text-white/85">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onSelect?.(isYearly ? "yearly" : "monthly")}
            className="mt-3 min-h-11 w-full rounded-lg bg-white text-sm font-semibold text-black transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {ctaLabel}
          </button>
        </div>
      </GlassPanel>
    );
  }
);
GlassPricingCard.displayName = "GlassPricingCard";

export { GlassPricingCard };
