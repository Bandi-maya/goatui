"use client";

import { useState } from "react";

const P = {
  Personal: [["Free", "$0", "1 project"], ["Pro", "$9", "Unlimited projects"]],
  Business: [["Team", "$29", "10 seats, roles"], ["Scale", "$99", "SSO and audit log"]],
} as const;

export default function PricingAudienceTabs() {
  const [a, setA] = useState<keyof typeof P>("Personal");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Audience">
          {(Object.keys(P) as (keyof typeof P)[]).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={a === k}
              onClick={() => setA(k)}
              className={`rounded-md border px-3 py-1.5 text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${a === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {k}
            </button>
          ))}
        </div>
        <ul key={a} className="mt-3 grid gap-2 animate-in fade-in duration-300 motion-reduce:animate-none @xl:grid-cols-2" role="tabpanel">
          {P[a].map(([n, p, d]) => (
            <li key={n} className="rounded-md border border-border bg-card p-3 @xl:p-4">
              <p className="text-sm text-muted-foreground">{n}</p>
              <p className="text-2xl font-semibold tabular-nums">{p}<span className="text-sm font-normal text-muted-foreground"> /mo</span></p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
