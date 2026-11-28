"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", "5 out of 5"],
  ["Looks like our own code.", "Omar", "4 out of 5"],
  ["Mobile just works.", "Jun", "5 out of 5"],
];

export default function TestimonialsCheckboxCompare() {
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (n: string) => setSel(sel.includes(n) ? sel.filter((x) => x !== n) : sel.length < 2 ? [...sel, n] : sel);
  const picked = ITEMS.filter((i) => sel.includes(i[1]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {ITEMS.map(([q, n]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <label className="flex cursor-pointer items-start gap-2 text-sm">
                <input type="checkbox" checked={sel.includes(n)} disabled={!sel.includes(n) && sel.length >= 2} onChange={() => toggle(n)} className="mt-0.5 size-4 shrink-0 accent-[hsl(var(--primary))]" />
                <span className="break-words">&ldquo;{q}&rdquo; <span className="text-xs text-muted-foreground">{n}</span></span>
              </label>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-md border border-border bg-card p-3 text-xs text-muted-foreground" aria-live="polite">
          {picked.length < 2 ? "Pick two quotes to compare ratings." : picked.map((p) => <p key={p[1]}>{p[1]}: <span className="whitespace-nowrap tabular-nums text-foreground">{p[2]}</span></p>)}
        </div>
      </div>
    </section>
  );
}
