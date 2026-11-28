"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";

const total = 60;

export default function PricingSplitCost() {
  const [n, setN] = React.useState(3);
  const btn = "grid size-6 place-items-center rounded-md border border-border transition-transform duration-150 active:scale-[0.9] disabled:opacity-40 motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-xs text-muted-foreground">Plan ${total} per month, split between</p>
          <div className="mt-2 flex items-center gap-2">
            <button type="button" aria-label="Fewer people" disabled={n <= 1} onClick={() => setN(n - 1)} className={btn}><HugeiconsIcon icon={MinusSignIcon} size={14} /></button>
            <span className="min-w-6 text-center text-sm font-semibold">{n}</span>
            <button type="button" aria-label="More people" disabled={n >= 10} onClick={() => setN(n + 1)} className={btn}><HugeiconsIcon icon={PlusSignIcon} size={14} /></button>
          </div>
          <p role="status" className="mt-2 text-2xl font-semibold whitespace-nowrap">${(total / n).toFixed(2)}</p>
          <p className="text-xs text-muted-foreground">each, per month</p>
        </div>
      </div>
    </section>
  );
}
