"use client";

import * as React from "react";

function Digit({ d }: { d: number }) {
  return (
    <span className="relative inline-block h-8 w-[0.6em] overflow-hidden align-bottom">
      <span className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `translateY(-${d * 2}rem)` }}>
        {Array.from({ length: 10 }, (_, i) => (<span key={i} className="h-8 text-center leading-8">{i}</span>))}
      </span>
    </span>
  );
}

export default function PricingPriceRoll() {
  const [yearly, setYearly] = React.useState(false);
  const p = yearly ? 24 : 29;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p aria-label={`$${p} per month`} className="flex items-end text-2xl font-semibold tabular-nums"><span aria-hidden>$</span><span aria-hidden className="flex"><Digit d={Math.floor(p / 10)} /><Digit d={p % 10} /></span></p>
          <p className="text-xs text-muted-foreground break-words">per month, billed {yearly ? "yearly" : "monthly"}</p>
          <button type="button" role="switch" aria-checked={yearly} onClick={() => setYearly((v) => !v)} className={`mt-2 min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${yearly ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>Yearly</button>
        </div>
      </div>
    </section>
  );
}
