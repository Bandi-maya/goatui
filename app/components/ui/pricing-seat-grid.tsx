"use client";

import { useState } from "react";

export default function PricingSeatGrid() {
  const [n, setN] = useState(3);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Pick seats</p>
          <div className="mt-3 grid grid-cols-5 gap-1.5" role="group" aria-label="Seats">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((s) => (
              <button key={s} type="button" aria-label={`${s} seats`} aria-pressed={s <= n} onClick={() => setN(s === n ? s - 1 : s)} className={`aspect-square rounded-md border text-xs tabular-nums transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none ${s <= n ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{s}</button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">{n} {n === 1 ? "seat" : "seats"}, <span className="whitespace-nowrap font-semibold tabular-nums text-foreground">${n * 9}/mo</span></p>
        </div>
      </div>
    </section>
  );
}
