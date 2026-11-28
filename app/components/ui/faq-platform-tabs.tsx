"use client";

import { useState } from "react";

const P = {
  Web: "Open Settings, choose Billing, then select Cancel plan.",
  iOS: "Open Settings on your phone, tap your name, then Subscriptions.",
  Android: "Open the Play Store, tap your profile, then Payments and subscriptions.",
} as const;

export default function FaqPlatformTabs() {
  const [p, setP] = useState<keyof typeof P>("Web");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-sm font-medium break-words">How do I cancel?</p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Platform">
          {(Object.keys(P) as (keyof typeof P)[]).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={p === k} onClick={() => setP(k)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${p === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{k}</button>
          ))}
        </div>
        <p className="mt-3 rounded-md border border-border bg-card p-4 text-sm text-muted-foreground break-words" aria-live="polite">{P[p]}</p>
      </div>
    </section>
  );
}
