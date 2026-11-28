"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

const tiers = [["1 to 5", 10, 1, 5], ["6 to 20", 8, 6, 20], ["21 plus", 6, 21, 99]] as const;

export default function PricingTierHighlight() {
  const [q, setQ] = React.useState(4);
  const cur = tiers.find(([, , lo, hi]) => q >= lo && q <= hi) ?? tiers[2];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Fewer seats" onClick={() => setQ((x) => Math.max(1, x - 1))} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95] motion-reduce:transition-none"><HugeiconsIcon icon={MinusSignIcon} size={14} /></button>
            <span className="min-w-6 text-center text-sm tabular-nums" aria-live="polite">{q}</span>
            <button type="button" aria-label="More seats" onClick={() => setQ((x) => Math.min(99, x + 1))} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95] motion-reduce:transition-none"><HugeiconsIcon icon={Add01Icon} size={14} /></button>
          </div>
          <ul className="mt-3 space-y-1">
            {tiers.map(([l, p]) => (
              <li key={l} className={`flex flex-wrap justify-between gap-x-2 rounded-md px-2 py-1 text-xs transition-colors duration-200 motion-reduce:transition-none ${cur[0] === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}><span className="whitespace-nowrap">{l}</span><span className="whitespace-nowrap tabular-nums">${p} each</span></li>
            ))}
          </ul>
          <p className="mt-2 text-sm font-medium whitespace-nowrap tabular-nums">Total ${q * cur[1]}</p>
        </div>
      </div>
    </section>
  );
}
