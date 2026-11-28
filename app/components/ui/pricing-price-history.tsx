"use client";

import { useState } from "react";

const H = [
  ["Jan", 29],
  ["Jun", 24],
  ["Nov", 19],
] as const;

export default function PricingPriceHistory() {
  const [open, setOpen] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm text-muted-foreground">Pro plan</p>
          <p className="text-3xl font-semibold tabular-nums">$19</p>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="mt-3 rounded-md border border-border px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
          >
            {open ? "Hide history" : "Price history"}
          </button>
          <div className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <ul className="overflow-hidden text-sm">
              {H.map(([m, p]) => (
                <li key={m} className="flex flex-wrap justify-between gap-x-3 border-b border-border py-2 last:border-0 first:mt-3">
                  <span className="text-muted-foreground">{m}</span>
                  <span className="tabular-nums">${p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
