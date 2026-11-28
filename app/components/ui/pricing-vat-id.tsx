"use client";

import { useState } from "react";

export default function PricingVatId() {
  const [on, setOn] = useState(false);
  const [id, setId] = useState("");
  const valid = on && id.trim().length >= 8;
  const price = 49;
  const tax = valid ? 0 : 9;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => setOn(!on)}
            className="rounded-md border border-border px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
          >
            I have a VAT ID
          </button>
          {on && (
            <input
              aria-label="VAT ID"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="DE12345678"
              className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            />
          )}
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex flex-wrap justify-between gap-x-3"><dt className="text-muted-foreground">Plan</dt><dd className="tabular-nums">${price}</dd></div>
            <div className="flex flex-wrap justify-between gap-x-3"><dt className="text-muted-foreground">Tax</dt><dd className="tabular-nums">${tax}</dd></div>
            <div className="flex flex-wrap justify-between gap-x-3 border-t border-border pt-1 font-medium"><dt>Total</dt><dd className="tabular-nums">${price + tax}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
