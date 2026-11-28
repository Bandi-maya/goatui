"use client";

import * as React from "react";

const CUR = { USD: { s: "$", r: 1 }, EUR: { s: "€", r: 0.92 }, INR: { s: "₹", r: 83 } } as const;
type Code = keyof typeof CUR;

export default function PricingSeats() {
  const [seats, setSeats] = React.useState(8);
  const [cur, setCur] = React.useState<Code>("USD");
  const unit = 12 * CUR[cur].r;
  const total = Math.round(seats * unit);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-6">
          <div role="group" aria-label="Currency" className="flex w-full rounded-full @xl:inline-flex @xl:w-auto bg-secondary p-1 text-xs font-medium">
            {(Object.keys(CUR) as Code[]).map((c) => (
              <button key={c} type="button" aria-pressed={cur === c} onClick={() => setCur(c)} className={`min-h-9 flex-1 rounded-full px-2 @xl:flex-none @xl:px-3 transition-[background-color,transform] duration-150 active:scale-[0.96] ${cur === c ? "bg-card shadow-sm" : "text-muted-foreground"}`}>{c}</button>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="seat-n" className="text-sm text-muted-foreground">Seats</label>
            <div className="flex items-center gap-1">
              <button type="button" aria-label="Fewer seats" onClick={() => setSeats((s) => Math.max(1, s - 1))} className="grid size-11 place-items-center rounded-full border border-border text-lg transition-transform duration-150 active:scale-[0.92]">-</button>
              <output id="seat-n" className="w-8 text-center text-lg font-semibold tabular-nums">{seats}</output>
              <button type="button" aria-label="More seats" onClick={() => setSeats((s) => Math.min(100, s + 1))} className="grid size-11 place-items-center rounded-full border border-border text-lg transition-transform duration-150 active:scale-[0.92]">+</button>
            </div>
          </div>
          <p className="mt-4 border-t border-border pt-4 text-3xl font-semibold tabular-nums tracking-tight">{CUR[cur].s}{total.toLocaleString("en-US")}<span className="ml-1 text-sm font-normal text-muted-foreground">/ month</span></p>
        </div>
      </div>
    </section>
  );
}
