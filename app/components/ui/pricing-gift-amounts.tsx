"use client";

import * as React from "react";

const amounts = [10, 25, 50, 100];

export default function PricingGiftAmounts() {
  const [a, setA] = React.useState(25);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Gift credit</p>
          <div role="group" aria-label="Amount" className="mt-2 flex flex-wrap gap-2">
            {amounts.map((x) => (
              <button key={x} type="button" aria-pressed={a === x} onClick={() => setA(x)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${a === x ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>${x}</button>
            ))}
          </div>
          <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Recipient gets ${a} of credit.</p>
        </div>
      </div>
    </section>
  );
}
