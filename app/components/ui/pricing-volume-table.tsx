"use client";

import * as React from "react";

const tiers = [
  { from: 1, to: 5, price: 12 },
  { from: 6, to: 20, price: 10 },
  { from: 21, to: 100, price: 8 },
];

export default function PricingVolumeTable() {
  const [n, setN] = React.useState(8);
  const active = tiers.find((t) => n >= t.from && n <= t.to) ?? tiers[0];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="vol-seats" className="block text-xs text-muted-foreground">Seats</label>
          <input id="vol-seats" type="number" min={1} max={100} value={n} onChange={(e) => setN(Math.min(100, Math.max(1, Number(e.target.value) || 1)))} className="mt-1 w-16 rounded-lg border border-border bg-background px-2 py-1 text-sm" />
          <ul className="mt-2 space-y-1">
            {tiers.map((t) => (
              <li key={t.from} aria-current={t === active} className={`flex flex-wrap justify-between gap-x-2 rounded-md px-2 py-1 text-xs transition-colors duration-150 motion-reduce:transition-none ${t === active ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                <span className="whitespace-nowrap">{t.from} to {t.to}</span>
                <span className="whitespace-nowrap">${t.price} each</span>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 text-sm font-semibold break-words">${n * active.price} per month</p>
        </div>
      </div>
    </section>
  );
}
