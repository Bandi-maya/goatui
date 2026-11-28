"use client";

import { useState } from "react";

const OPTS = [
  { k: "1 month", per: 49, note: "No commitment" },
  { k: "12 months", per: 42, note: "Save 14%" },
  { k: "24 months", per: 37, note: "Save 24%" },
];

export default function PricingContractLength() {
  const [i, setI] = useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Commitment</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Contract length">
            {OPTS.map((o, n) => (
              <button key={o.k} type="button" role="radio" aria-checked={i === n} onClick={() => setI(n)} className={`whitespace-nowrap rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === n ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{o.k}</button>
            ))}
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums" aria-live="polite">${OPTS[i].per}<span className="text-sm font-normal text-muted-foreground"> per month</span></p>
          <p className="mt-1 text-xs text-muted-foreground">{OPTS[i].note}</p>
        </div>
      </div>
    </section>
  );
}
