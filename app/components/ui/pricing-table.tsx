"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon, MinusSignIcon, CrownIcon } from "@hugeicons/core-free-icons";

export interface PricingTier {
  name: string;
  description?: string;
  monthly: number;
  yearly: number;
  currency?: string;
  highlight?: boolean;
  cta?: string;
}

export interface PricingFeature {
  label: string;
  hint?: string;
  values: (boolean | string)[];
}

export interface PricingTableProps extends React.HTMLAttributes<HTMLDivElement> {
  tiers?: PricingTier[];
  features?: PricingFeature[];
  defaultCycle?: "monthly" | "yearly";
  yearlyBadge?: string;
}

// Motion language: fast ease-out, small distances, no bounce (Kowalski rules).
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const PRICE_SWAP = { duration: 0.18, ease: EASE_OUT };
const TOGGLE_SPRING = { type: "spring", stiffness: 550, damping: 38, mass: 0.6 } as const;

const DEFAULT_TIERS: PricingTier[] = [
  {
    name: "Starter",
    description: "For side projects",
    monthly: 0,
    yearly: 0,
    cta: "Start free",
  },
  {
    name: "Pro",
    description: "For growing teams",
    monthly: 18,
    yearly: 15,
    highlight: true,
    cta: "Get Pro",
  },
  {
    name: "Scale",
    description: "For companies",
    monthly: 49,
    yearly: 39,
    cta: "Contact sales",
  },
];

const DEFAULT_FEATURES: PricingFeature[] = [
  { label: "Projects", values: ["3", "Unlimited", "Unlimited"] },
  { label: "Component library", values: [true, true, true] },
  { label: "Custom themes", values: [false, true, true] },
  { label: "Team seats", values: ["1", "5", "Unlimited"] },
  { label: "Priority support", values: [false, true, true] },
  { label: "SSO & audit log", values: [false, false, true] },
  { label: "Usage analytics", values: [false, true, true] },
];

function FeatureValue({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
        <HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-muted text-muted-foreground/60">
        <HugeiconsIcon icon={MinusSignIcon} size={12} strokeWidth={2.5} />
      </span>
    );
  }
  return <span className="text-xs sm:text-sm font-medium text-foreground tabular-nums">{value}</span>;
}

// Animated price block shared by the stacked cards and the comparison table.
function TierPrice({
  tier,
  cycle,
  reduceMotion,
}: {
  tier: PricingTier;
  cycle: "monthly" | "yearly";
  reduceMotion: boolean | null;
}) {
  return (
    <>
      <div className="mt-1 flex items-baseline gap-1">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={cycle}
            initial={reduceMotion ? false : { y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: -8, opacity: 0 }}
            transition={PRICE_SWAP}
            className="text-xl sm:text-2xl font-bold tracking-tight text-foreground tabular-nums"
          >
            {tier.currency ?? "$"}
            {cycle === "monthly" ? tier.monthly : tier.yearly}
          </motion.span>
        </AnimatePresence>
        <span className="text-[11px] sm:text-xs text-muted-foreground">/ mo</span>
      </div>
      {cycle === "yearly" && tier.monthly > 0 && (
        <span className="text-[10px] sm:text-[11px] text-muted-foreground">billed yearly</span>
      )}
    </>
  );
}

function TierCta({ tier, reduceMotion }: { tier: PricingTier; reduceMotion: boolean | null }) {
  return (
    <motion.button
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={TOGGLE_SPRING}
      className={clsx(
        "mt-1.5 sm:mt-2 inline-flex items-center justify-center whitespace-nowrap rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm font-semibold outline-none transition-colors duration-150",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
        tier.highlight
          ? "bg-primary text-primary-foreground hover:opacity-90"
          : "border border-border bg-card text-foreground hover:bg-muted/60"
      )}
    >
      {tier.cta ?? "Choose"}
    </motion.button>
  );
}

const PricingTable = React.forwardRef<HTMLDivElement, PricingTableProps>(
  (
    {
      className,
      tiers = DEFAULT_TIERS,
      features = DEFAULT_FEATURES,
      defaultCycle = "monthly",
      yearlyBadge = "Save 20%",
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [cycle, setCycle] = React.useState<"monthly" | "yearly">(defaultCycle);

    return (
      <div ref={ref} className={clsx("w-full", className)} {...props}>
        {/* Billing cycle toggle: capsule with sliding knob */}
        <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2">
          <div
            role="tablist"
            aria-label="Billing cycle"
            className="relative flex items-center rounded-full border border-border bg-muted/60 p-1"
          >
            {(["monthly", "yearly"] as const).map((option) => {
              const active = cycle === option;
              return (
                <button
                  key={option}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCycle(option)}
                  className={clsx(
                    "relative z-10 rounded-full px-3.5 sm:px-5 py-1.5 text-xs sm:text-sm font-semibold capitalize outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "pricing-cycle-knob"}
                      transition={reduceMotion ? { duration: 0 } : TOGGLE_SPRING}
                      className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
                    />
                  )}
                  {option}
                </button>
              );
            })}
          </div>
          <span className="whitespace-nowrap rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] sm:text-xs font-bold text-emerald-600 dark:text-emerald-400">
            {yearlyBadge}
          </span>
        </div>

        {/* Stacked plan cards below lg: every tier and feature stays visible at 360/768 */}
        <div className="space-y-3 lg:hidden">
          {tiers.map((tier, tierIndex) => (
            <section
              key={tier.name}
              aria-label={`${tier.name} plan`}
              className={clsx(
                "w-full max-w-full rounded-md border bg-card p-3 sm:p-4",
                "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
                tier.highlight ? "border-primary ring-1 ring-primary/30" : "border-border"
              )}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-sm sm:text-base font-bold tracking-tight text-foreground">
                  {tier.name}
                </span>
                {tier.highlight && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
                    <HugeiconsIcon icon={CrownIcon} size={10} strokeWidth={2} />
                    Popular
                  </span>
                )}
              </div>
              {tier.description && (
                <p className="mt-0.5 text-[11px] sm:text-xs text-muted-foreground">{tier.description}</p>
              )}
              <div className="flex flex-wrap items-end justify-between gap-2">
                <TierPrice tier={tier} cycle={cycle} reduceMotion={reduceMotion} />
                <TierCta tier={tier} reduceMotion={reduceMotion} />
              </div>
              <ul className="mt-2.5 divide-y divide-border border-t border-border">
                {features.map((feature) => (
                  <li key={feature.label} className="flex items-center justify-between gap-2 py-1.5">
                    <span className="min-w-0 text-[11px] sm:text-xs text-muted-foreground">
                      {feature.label}
                    </span>
                    <FeatureValue value={feature.values[tierIndex]} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Comparison table from lg up, where all columns fit */}
        <div className="hidden lg:block overflow-x-auto rounded-md border border-border bg-card shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]">
          <table className="w-full min-w-[430px] sm:min-w-[620px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="sticky left-0 z-10 min-w-[112px] sm:min-w-[180px] bg-card p-3 sm:p-4 align-bottom">
                  <span className="text-xs sm:text-sm font-semibold text-muted-foreground">Features</span>
                </th>
                {tiers.map((tier) => (
                  <th
                    key={tier.name}
                    className={clsx(
                      "min-w-[104px] sm:min-w-[160px] p-3 sm:p-4 align-top",
                      tier.highlight && "bg-primary/[0.04]"
                    )}
                  >
                    <div className="flex flex-col gap-1 sm:gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm sm:text-base font-bold tracking-tight text-foreground">
                          {tier.name}
                        </span>
                        {tier.highlight && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
                            <HugeiconsIcon icon={CrownIcon} size={10} strokeWidth={2} />
                            Popular
                          </span>
                        )}
                      </div>
                      {tier.description && (
                        <span className="text-[11px] sm:text-xs font-normal text-muted-foreground">
                          {tier.description}
                        </span>
                      )}
                      <TierPrice tier={tier} cycle={cycle} reduceMotion={reduceMotion} />
                      <TierCta tier={tier} reduceMotion={reduceMotion} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {features.map((feature) => (
                <tr key={feature.label} className="transition-colors duration-150 hover:bg-muted/40">
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-card p-3 sm:p-4 text-left font-normal"
                  >
                    <span className="block text-xs sm:text-sm text-foreground">{feature.label}</span>
                    {feature.hint && (
                      <span className="block text-[10px] sm:text-[11px] text-muted-foreground">
                        {feature.hint}
                      </span>
                    )}
                  </th>
                  {feature.values.map((value, i) => (
                    <td
                      key={`${feature.label}-${tiers[i]?.name ?? i}`}
                      className={clsx("p-3 sm:p-4", tiers[i]?.highlight && "bg-primary/[0.04]")}
                    >
                      <FeatureValue value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
);
PricingTable.displayName = "PricingTable";

export default PricingTable;
