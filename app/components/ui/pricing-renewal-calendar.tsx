"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const lens = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export default function PricingRenewalCalendar() {
  const [m, setM] = useState(11);
  const go = (d: number) => setM((x) => (x + d + 12) % 12);
  const btn = "grid size-6 place-items-center rounded-md border border-border transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <div className="flex items-center justify-between gap-2">
            <button type="button" aria-label="Previous month" onClick={() => go(-1)} className={btn}><HugeiconsIcon icon={ChevronLeftIcon} size={14} /></button>
            <p className="text-sm font-medium" aria-live="polite">{months[m]}</p>
            <button type="button" aria-label="Next month" onClick={() => go(1)} className={btn}><HugeiconsIcon icon={ChevronRightIcon} size={14} /></button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-0.5 text-center text-[10px] tabular-nums @xl:text-xs">
            {Array.from({ length: lens[m] }, (_, i) => i + 1).map((d) => (
              <span key={d} className={`grid aspect-square place-items-center rounded-md ${d === 15 ? "bg-primary font-semibold text-primary-foreground" : "text-muted-foreground"}`}>{d}</span>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Renews <span className="whitespace-nowrap font-semibold text-foreground">{months[m]} 15</span>, <span className="whitespace-nowrap font-semibold tabular-nums text-foreground">$29</span></p>
        </div>
      </div>
    </section>
  );
}
