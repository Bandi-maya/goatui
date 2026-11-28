"use client";

import * as React from "react";

const qs = [["What is included?", "All sections, free to copy."], ["Can I edit them?", "Yes, they are plain code."], ["Is there a license?", "MIT, use anywhere."]];

export default function FaqOpenAllButton() {
  const [open, setOpen] = React.useState<boolean[]>([false, false, false]);
  const all = open.every(Boolean);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <button type="button" onClick={() => setOpen(open.map(() => !all))} className="min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">{all ? "Collapse all" : "Expand all"}</button>
        <ul className="mt-2 space-y-1.5">
          {qs.map(([q, a], i) => (
            <li key={q} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={open[i]} onClick={() => setOpen(open.map((v, k) => (k === i ? !v : v)))} className="min-h-10 w-full px-3 py-2 text-left text-sm font-medium break-words">{q}</button>
              {open[i] && <p className="px-3 pb-3 text-xs text-muted-foreground break-words">{a}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
