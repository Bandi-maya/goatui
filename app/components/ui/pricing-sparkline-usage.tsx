"use client";

import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const V = [120, 180, 150, 260, 220, 90, 140];

export default function PricingSparklineUsage() {
  const [i, setI] = useState(3);
  const max = 300;
  const pts = V.map((v, n) => `${(n / 6) * 100},${40 - (v / max) * 36}`).join(" ");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">API calls this week</p>
          <svg viewBox="0 0 100 44" className="mt-2 h-16 w-full overflow-visible" role="img" aria-label="Daily API calls">
            <polyline points={pts} fill="none" className="stroke-primary" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <circle cx={(i / 6) * 100} cy={40 - (V[i] / max) * 36} r="2.5" className="fill-primary" />
          </svg>
          <div className="mt-1 flex flex-wrap gap-1" role="radiogroup" aria-label="Day">
            {DAYS.map((d, n) => (
              <button key={d} type="button" role="radio" aria-checked={i === n} onClick={() => setI(n)} className={`rounded-md border px-1.5 py-1.5 text-left text-[10px] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === n ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{d}</button>
            ))}
          </div>
          <p className="mt-2 text-sm" aria-live="polite">{DAYS[i]}: <span className="whitespace-nowrap font-semibold tabular-nums">{V[i]}</span> calls</p>
        </div>
      </div>
    </section>
  );
}
