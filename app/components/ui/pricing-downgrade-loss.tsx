"use client";

import { useState } from "react";

const LOSS = ["Unlimited projects", "Priority support", "Team roles"];

export default function PricingDowngradeLoss() {
  const [plan, setPlan] = useState<"pro" | "free">("pro");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Plan">
            {(["pro", "free"] as const).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={plan === p}
                onClick={() => setPlan(p)}
                className={`rounded-md border px-3 py-1.5 text-left text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${plan === p ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
              >
                {p === "pro" ? "Pro $19" : "Free $0"}
              </button>
            ))}
          </div>
          <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${plan === "free" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <p className="mt-4 text-sm font-medium">You will lose</p>
              <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                {LOSS.map((l) => (
                  <li key={l} className="break-words">{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
