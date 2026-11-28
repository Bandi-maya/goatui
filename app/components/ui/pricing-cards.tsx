"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

type Plan = {
  name: string;
  blurb: string;
  monthly: number;
  yearly: number;
  features: string[];
  featured?: boolean;
  cta: string;
};

const PLANS: Plan[] = [
  { name: "Starter", blurb: "For side projects and first launches.", monthly: 0, yearly: 0, cta: "Start free", features: ["3 projects", "Community support", "Basic analytics"] },
  { name: "Team", blurb: "For small teams shipping every week.", monthly: 24, yearly: 19, featured: true, cta: "Start 14-day trial", features: ["Unlimited projects", "Priority support", "Advanced analytics", "Role-based access"] },
  { name: "Scale", blurb: "For companies with compliance needs.", monthly: 79, yearly: 64, cta: "Talk to sales", features: ["Everything in Team", "SSO and audit log", "99.9% uptime SLA", "Dedicated manager"] },
];

export default function PricingCards({ plans = PLANS }: { plans?: Plan[] }) {
  const [yearly, setYearly] = React.useState(true);

  return (
    <section className="@container w-full text-foreground [--ease:cubic-bezier(0.23,1,0.32,1)]">
      <div className="mx-auto max-w-5xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-4xl">Pricing that stays out of the way</h2>
          <p className="mt-2 text-sm text-muted-foreground @xl:mt-3 @xl:text-base">Pick a plan, change it any time. No setup fees.</p>
        </div>

        <div className="mt-5 flex justify-center @xl:mt-8">
          <div role="group" aria-label="Billing period" className="relative inline-grid grid-cols-2 rounded-full border border-border bg-secondary p-1 text-xs font-medium @xl:text-sm">
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-card shadow-sm transition-transform duration-200 motion-reduce:transition-none"
              style={{ transform: yearly ? "translateX(100%)" : "translateX(0)", transitionTimingFunction: "var(--ease)" }}
            />
            {[
              { label: "Monthly", v: false },
              { label: "Yearly", v: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={yearly === o.v}
                onClick={() => setYearly(o.v)}
                className={`relative z-10 rounded-full px-4 py-1.5 transition-colors duration-150 active:scale-[0.97] @xl:px-5 ${yearly === o.v ? "text-foreground" : "text-muted-foreground"}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">Yearly saves about 20%</p>

        <div className="mt-6 grid grid-cols-1 gap-3 @xl:mt-8 @xl:gap-4 @3xl:grid-cols-3 @3xl:items-stretch">
          {plans.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <article
                key={p.name}
                className={`flex flex-col rounded-md border p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 @xl:p-6 ${
                  p.featured ? "border-primary bg-primary text-primary-foreground shadow-md @3xl:-my-3 @3xl:py-9" : "border-border bg-card text-card-foreground"
                }`}
                style={{ transitionTimingFunction: "var(--ease)" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">{p.name}</h3>
                  {p.featured && <span className="rounded-full bg-primary-foreground/15 px-2 py-0.5 text-[11px] font-medium">Most chosen</span>}
                </div>
                <p className={`mt-1 text-sm ${p.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.blurb}</p>
                <p className="mt-4 flex items-baseline gap-1 @xl:mt-5">
                  <span className="text-3xl font-semibold tabular-nums tracking-tight @xl:text-4xl">${price}</span>
                  <span className={`text-sm ${p.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>/ user / month</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm @xl:mt-5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <HugeiconsIcon icon={Tick02Icon} size={16} className="mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`mt-5 min-h-11 rounded-xl px-4 text-sm font-medium transition-[transform,background-color] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring @xl:mt-6 ${
                    p.featured ? "bg-primary-foreground text-primary hover:opacity-90" : "bg-foreground text-background hover:opacity-90"
                  }`}
                >
                  {p.cta}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
