"use client";

import { useState } from "react";

const stages = {
  Now: ["Unlimited projects", "Team seats", "CSV export"],
  Next: ["SSO login", "Audit log"],
  Later: ["Custom roles", "Usage API", "Data residency"],
} as const;
type Stage = keyof typeof stages;

export default function PricingFeatureRoadmap() {
  const [s, setS] = useState<Stage>("Now");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <div className="flex flex-wrap gap-1" role="group" aria-label="Roadmap stage">
            {(Object.keys(stages) as Stage[]).map((k) => (
              <button key={k} type="button" aria-pressed={s === k} onClick={() => setS(k)} className={`rounded-md border px-3 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${s === k ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k} <span className="tabular-nums opacity-70">{stages[k].length}</span></button>
            ))}
          </div>
          <ul key={s} className="mt-3 space-y-1.5 text-sm animate-in fade-in duration-200 motion-reduce:animate-none">
            {stages[s].map((f) => (
              <li key={f} className="flex items-start gap-2 break-words"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
