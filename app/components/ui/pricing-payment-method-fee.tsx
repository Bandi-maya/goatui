"use client";

import * as React from "react";

const methods = [
  { n: "Card", fee: 0.5 },
  { n: "Bank", fee: 0 },
  { n: "UPI", fee: 0.2 },
];
const base = 20;

export default function PricingPaymentMethodFee() {
  const [i, setI] = React.useState(0);
  const total = base + methods[i].fee;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Pay with</p>
          <div role="radiogroup" aria-label="Payment method" className="mt-2 flex flex-wrap gap-2">
            {methods.map((m, j) => (
              <button key={m.n} type="button" role="radio" aria-checked={i === j} onClick={() => setI(j)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === j ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{m.n}</button>
            ))}
          </div>
          <p className="mt-3 text-2xl font-semibold whitespace-nowrap tabular-nums">${total.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground break-words">{methods[i].fee ? `Includes $${methods[i].fee.toFixed(2)} fee.` : "No fee."}</p>
        </div>
      </div>
    </section>
  );
}
