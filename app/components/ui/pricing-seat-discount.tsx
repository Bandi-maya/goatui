"use client";

import * as React from "react";

const tiers = [[1, 12], [5, 10], [20, 8]];

export default function PricingSeatDiscount() {
  const [seats, setSeats] = React.useState(5);
  const rate = [...tiers].reverse().find(([n]) => seats >= n)?.[1] ?? 12;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <label htmlFor="seat-disc" className="text-sm font-medium">Seats: <span className="tabular-nums">{seats}</span></label>
          <input id="seat-disc" type="range" min={1} max={30} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="mt-2 block w-full accent-primary" />
          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
            {tiers.map(([n, r]) => (
              <li key={n} className={`whitespace-nowrap rounded-lg border px-2 py-1 transition-colors duration-150 ${r === rate ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{n}+ seats at ${r}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm break-words">Total <span className="whitespace-nowrap font-medium tabular-nums">${seats * rate}</span> per month.</p>
        </div>
      </div>
    </section>
  );
}
