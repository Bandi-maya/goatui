"use client";

import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function PricingDateRange() {
  const [r, setR] = useState<[number, number | null]>([1, 3]);
  const pick = (n: number) => {
    if (r[1] !== null) setR([n, null]);
    else if (n < r[0]) setR([n, null]);
    else setR([r[0], n]);
  };
  const days = r[1] === null ? 0 : r[1] - r[0] + 1;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Day pass range</p>
          <div className="mt-2 flex flex-wrap gap-1" role="group" aria-label="Days">
            {DAYS.map((d, n) => {
              const inR = r[1] !== null && n >= r[0] && n <= r[1];
              const edge = n === r[0] || n === r[1];
              return (
                <button key={d} type="button" aria-pressed={inR || edge} onClick={() => pick(n)} className={`rounded-md border px-2 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${edge ? "border-primary bg-primary text-primary-foreground" : inR ? "border-border bg-muted" : "border-border"}`}>{d}</button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">{r[1] === null ? "Pick the last day." : <>{days} {days === 1 ? "day" : "days"}, <span className="whitespace-nowrap font-semibold tabular-nums text-foreground">${days * 6}</span></>}</p>
        </div>
      </div>
    </section>
  );
}
