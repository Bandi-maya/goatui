"use client";

import * as React from "react";

export default function PricingCoupon() {
  const [code, setCode] = React.useState("");
  const [applied, setApplied] = React.useState(false);
  const [bad, setBad] = React.useState(false);
  const price = applied ? 20 : 25;
  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = code.trim().toUpperCase() === "GOAT20";
    setApplied(ok);
    setBad(!ok);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Pro plan</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">${price}<span className="text-xs font-normal text-muted-foreground">/mo</span>
            {applied && <span className="ml-2 text-xs font-normal text-muted-foreground line-through">$25</span>}</p>
          <form onSubmit={apply} className="mt-3 flex flex-wrap gap-2">
            <label className="sr-only" htmlFor="coupon">Coupon code</label>
            <input id="coupon" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" className="min-h-10 w-full min-w-0 rounded-lg border border-border bg-background px-3 text-sm @xl:w-auto @xl:flex-1" />
            <button type="submit" className="min-h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Apply</button>
          </form>
          <p role="status" className="mt-2 min-h-5 text-xs text-muted-foreground break-words">{applied ? "20% off applied." : bad ? "That code is not valid." : "Try GOAT20."}</p>
        </div>
      </div>
    </section>
  );
}
