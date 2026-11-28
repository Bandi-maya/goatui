"use client";

import * as React from "react";

export default function PricingInvoicePreview() {
  const [seats, setSeats] = React.useState(5);
  const sub = seats * 12;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="inv-seats" className="text-sm font-medium">Seats: <span className="tabular-nums">{seats}</span></label>
          <input id="inv-seats" type="range" min={1} max={20} value={seats} onChange={(e) => setSeats(Number(e.target.value))} className="mt-2 h-8 w-full cursor-pointer accent-[hsl(var(--primary))]" />
          <dl className="mt-2 space-y-1.5 text-sm">
            <div className="flex flex-wrap justify-between gap-x-3"><dt className="text-muted-foreground">{seats} seats at $12</dt><dd className="ml-auto tabular-nums">${sub}</dd></div>
            <div className="flex flex-wrap justify-between gap-x-3 border-t border-border pt-1.5 font-semibold"><dt>Due today</dt><dd className="ml-auto tabular-nums">${sub}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
