"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";

const all = [
  { id: "pro", n: "Pro plan", p: 24 },
  { id: "seat", n: "Extra seat", p: 8 },
  { id: "sup", n: "Priority support", p: 15 },
];

export default function PricingCartSummary() {
  const [items, setItems] = React.useState(all);
  const total = items.reduce((s, i) => s + i.p, 0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ul className="space-y-1">
            {items.map((i) => (
              <li key={i.id} className="flex items-start gap-2 text-xs">
                <span className="min-w-0 flex-1 break-words">{i.n}</span>
                <span className="whitespace-nowrap">${i.p}</span>
                <button type="button" aria-label={`Remove ${i.n}`} onClick={() => setItems(items.filter((x) => x.id !== i.id))} className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-transform duration-150 active:scale-[0.9] motion-reduce:transition-none"><HugeiconsIcon icon={Cancel01Icon} size={14} /></button>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 flex justify-between gap-2 border-t border-border pt-2 text-sm font-semibold"><span>Total</span><span className="whitespace-nowrap">${total}</span></p>
        </div>
      </div>
    </section>
  );
}
