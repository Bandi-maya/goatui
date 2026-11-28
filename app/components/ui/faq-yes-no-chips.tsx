"use client";

import * as React from "react";

const qs = [
  ["Is there a free tier?", true],
  ["Do I need a credit card?", false],
  ["Can I use it with Next.js?", true],
] as const;

export default function FaqYesNoChips() {
  const [shown, setShown] = React.useState<number[]>([]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {qs.map(([q, yes], i) => (
            <li key={q} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 @xl:px-4">
              <span className="min-w-0 text-sm break-words">{q}</span>
              <button type="button" onClick={() => setShown((s) => (s.includes(i) ? s : [...s, i]))} className={`min-h-9 rounded-full border px-3 py-1 text-xs transition-[background-color,transform] duration-150 active:scale-[0.95] ${shown.includes(i) ? "border-transparent bg-secondary font-medium" : "border-border text-muted-foreground"}`}>{shown.includes(i) ? (yes ? "Yes" : "No") : "Reveal"}</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
