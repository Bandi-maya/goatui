"use client";

import * as React from "react";

const opts = [
  { id: "solo", label: "Just me", plan: "Solo, $9/mo" },
  { id: "team", label: "A small team", plan: "Team, $24/mo" },
  { id: "org", label: "A whole company", plan: "Scale, $99/mo" },
];

export default function PricingPlanQuiz() {
  const [pick, setPick] = React.useState<string | null>(null);
  const plan = opts.find((o) => o.id === pick)?.plan;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Who will use it?</p>
          <div role="radiogroup" aria-label="Who will use it" className="mt-3 space-y-2">
            {opts.map((o) => (
              <button key={o.id} type="button" role="radio" aria-checked={pick === o.id} onClick={() => setPick(o.id)}
                className={`flex min-h-10 w-full items-center rounded-lg border px-3 py-2 text-left text-sm break-words transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${pick === o.id ? "border-primary bg-secondary" : "border-border"}`}>{o.label}</button>
            ))}
          </div>
          <p role="status" className="mt-3 min-h-5 text-sm text-muted-foreground break-words">{plan ? `We suggest ${plan}.` : "Pick one to see a suggestion."}</p>
        </div>
      </div>
    </section>
  );
}
