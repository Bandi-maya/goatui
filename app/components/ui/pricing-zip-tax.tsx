"use client";

import { useState } from "react";

const RATES: Record<string, number> = { "94107": 8.5, "10001": 8.9, "73301": 8.25 };

export default function PricingZipTax() {
  const [zip, setZip] = useState("");
  const rate = RATES[zip];
  const price = 49;
  const tax = rate ? Math.round(price * rate) / 100 : 0;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="zip" className="text-sm font-medium">ZIP code</label>
          <input
            id="zip"
            inputMode="numeric"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
            placeholder="94107"
            className="mt-2 w-28 rounded-md border border-border bg-background px-3 py-2 text-sm tabular-nums"
          />
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">
            {zip.length < 5 ? "Enter 5 digits" : rate ? `Sales tax ${rate}%` : "No tax for this ZIP"}
          </p>
          <dl className="mt-2 space-y-1 text-sm">
            <div className="flex flex-wrap justify-between gap-x-3"><dt className="text-muted-foreground">Plan</dt><dd className="tabular-nums">${price.toFixed(2)}</dd></div>
            <div className="flex flex-wrap justify-between gap-x-3"><dt className="text-muted-foreground">Tax</dt><dd className="tabular-nums">${tax.toFixed(2)}</dd></div>
            <div className="flex flex-wrap justify-between gap-x-3 border-t border-border pt-1 font-medium"><dt>Total</dt><dd className="tabular-nums">${(price + tax).toFixed(2)}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
