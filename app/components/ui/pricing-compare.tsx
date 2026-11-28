"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

const TIERS = ["Basic", "Pro", "Business"] as const;
const PRICES = ["$0", "$18", "$52"];
const ROWS: { label: string; values: (boolean | string)[] }[] = [
  { label: "Projects", values: ["3", "Unlimited", "Unlimited"] },
  { label: "Team members", values: ["1", "10", "50"] },
  { label: "Custom domains", values: [false, true, true] },
  { label: "Audit log", values: [false, false, true] },
  { label: "Priority support", values: [false, true, true] },
];

function Cell({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <span className="text-sm tabular-nums">{v}</span>;
  return v ? (
    <HugeiconsIcon icon={Tick02Icon} size={18} className="text-primary" aria-label="Included" />
  ) : (
    <HugeiconsIcon icon={Cancel01Icon} size={18} className="text-muted-foreground/60" aria-label="Not included" />
  );
}

export default function PricingCompare() {
  const [tier, setTier] = React.useState(1);

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Compare plans</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">Everything side by side, nothing hidden in footnotes.</p>

        {/* Mobile: one plan at a time */}
        <div className="mt-5 @3xl:hidden">
          <div role="tablist" aria-label="Plan" className="flex flex-wrap gap-1 rounded-md bg-secondary p-1">
            {TIERS.map((t, i) => (
              <button
                key={t}
                role="tab"
                aria-selected={tier === i}
                onClick={() => setTier(i)}
                className={`min-h-10 flex-1 rounded-lg px-2 py-1 text-xs font-medium @xl:text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${tier === i ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="mt-4 text-3xl font-semibold tabular-nums">{PRICES[tier]}<span className="ml-1 text-sm font-normal text-muted-foreground">/ month</span></p>
          <dl className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
            {ROWS.map((r) => (
              <div key={r.label} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-3 py-3 @xl:px-4">
                <dt className="text-sm text-muted-foreground">{r.label}</dt>
                <dd className="ml-auto text-right"><Cell v={r.values[tier]} /></dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Tablet and up: full table */}
        <div className="mt-6 hidden overflow-hidden rounded-md border border-border bg-card @3xl:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-sm font-medium text-muted-foreground"><span className="sr-only">Feature</span></th>
                {TIERS.map((t, i) => (
                  <th key={t} className={`p-4 align-bottom ${i === 1 ? "bg-secondary" : ""}`}>
                    <div className="text-sm font-semibold">{t}</div>
                    <div className="mt-1 text-2xl font-semibold tabular-nums">{PRICES[i]}<span className="ml-1 text-xs font-normal text-muted-foreground">/ mo</span></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label} className="border-b border-border last:border-0">
                  <th scope="row" className="p-4 text-sm font-normal text-muted-foreground">{r.label}</th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`p-4 ${i === 1 ? "bg-secondary" : ""}`}><Cell v={v} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
