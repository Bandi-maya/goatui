"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";

const price = 9;

export default function PricingAddSeatsList() {
  const [names, setNames] = React.useState<string[]>(["Ana"]);
  const [v, setV] = React.useState("");
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const n = v.trim();
    if (n && !names.includes(n)) setNames([...names, n]);
    setV("");
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <form onSubmit={add} className="flex flex-wrap gap-2">
            <label htmlFor="seat-name" className="sr-only">Seat name</label>
            <input id="seat-name" value={v} onChange={(e) => setV(e.target.value)} placeholder="Name" className="w-full min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
            <button type="submit" className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Add seat</button>
          </form>
          <ul className="mt-2 space-y-1">
            {names.map((n) => (
              <li key={n} className="flex items-center justify-between gap-2 text-xs">
                <span className="min-w-0 break-words">{n}</span>
                <button type="button" aria-label={`Remove ${n}`} onClick={() => setNames(names.filter((x) => x !== n))} className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground transition-transform duration-150 active:scale-[0.9] motion-reduce:transition-none"><HugeiconsIcon icon={Cancel01Icon} size={14} /></button>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 border-t border-border pt-2 text-sm font-semibold whitespace-nowrap">${names.length * price} per month</p>
        </div>
      </div>
    </section>
  );
}
