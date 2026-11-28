"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";

const MIN = 3;

export default function PricingMinSeats() {
  const [n, setN] = useState(3);
  const btn = `grid size-6 shrink-0 place-items-center rounded-md border border-border transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none disabled:opacity-40 @xl:size-8`;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Seats</p>
          <div className="mt-2 flex items-center gap-1.5">
            <button type="button" aria-label="Remove a seat" disabled={n <= MIN} onClick={() => setN(n - 1)} className={btn}><HugeiconsIcon icon={MinusSignIcon} size={14} /></button>
            <span className="w-6 text-center text-sm tabular-nums">{n}</span>
            <button type="button" aria-label="Add a seat" disabled={n >= 20} onClick={() => setN(n + 1)} className={btn}><HugeiconsIcon icon={PlusSignIcon} size={14} /></button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground break-words" aria-live="polite">{n === MIN ? "Minimum is 3 seats on this plan." : "Billed per seat."}</p>
          <p className="mt-2 text-sm"><span className="whitespace-nowrap font-semibold tabular-nums">${n * 9}</span> per month</p>
        </div>
      </div>
    </section>
  );
}
