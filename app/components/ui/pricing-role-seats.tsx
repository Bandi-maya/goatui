"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";

const ROLES = [["Admin", 12], ["Member", 8], ["Viewer", 0]] as const;

export default function PricingRoleSeats() {
  const [c, setC] = useState([1, 3, 2]);
  const set = (i: number, d: number) => setC(c.map((v, j) => (j === i ? Math.max(0, Math.min(50, v + d)) : v)));
  const total = ROLES.reduce((s, [, p], i) => s + p * c[i], 0);
  const btn = `grid size-6 shrink-0 place-items-center rounded-md border border-border transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none disabled:opacity-40 @xl:size-8`;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <ul className="space-y-2">
            {ROLES.map(([r, p], i) => (
              <li key={r} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="text-sm"><span className="whitespace-nowrap">{r}</span> <span className="whitespace-nowrap text-xs text-muted-foreground">${p} each</span></span>
                <span className="flex items-center gap-1.5">
                  <button type="button" aria-label={`Remove one ${r}`} disabled={c[i] === 0} onClick={() => set(i, -1)} className={btn}><HugeiconsIcon icon={MinusSignIcon} size={14} /></button>
                  <span className="w-5 text-center text-sm tabular-nums">{c[i]}</span>
                  <button type="button" aria-label={`Add one ${r}`} onClick={() => set(i, 1)} className={btn}><HugeiconsIcon icon={PlusSignIcon} size={14} /></button>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-border pt-3 text-sm" aria-live="polite">Total <span className="whitespace-nowrap font-semibold tabular-nums">${total}</span> per month</p>
        </div>
      </div>
    </section>
  );
}
