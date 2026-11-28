"use client";

import { useState } from "react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const rate = (n: number) => (n >= 10 ? 8 : n >= 5 ? 9 : 10);

export default function PricingNextTierHint() {
  const [n, setN] = useState(3);
  const to = n >= 10 ? 0 : n >= 5 ? 10 - n : 5 - n;
  const btn = "flex size-6 items-center justify-center rounded-md border border-border text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" aria-label="Fewer seats" onClick={() => setN(Math.max(1, n - 1))} className={btn}><HugeiconsIcon icon={MinusSignIcon} size={14} /></button>
            <span className="min-w-12 text-center text-sm tabular-nums">{n} seats</span>
            <button type="button" aria-label="More seats" onClick={() => setN(n + 1)} className={btn}><HugeiconsIcon icon={PlusSignIcon} size={14} /></button>
          </div>
          <p className="mt-3 text-2xl font-semibold tabular-nums">${rate(n)} <span className="text-sm font-normal text-muted-foreground">per seat</span></p>
          <p className="mt-1 min-h-5 text-xs text-muted-foreground" aria-live="polite">
            {to > 0 ? `Add ${to} more for a lower rate` : "Best rate unlocked"}
          </p>
        </div>
      </div>
    </section>
  );
}
