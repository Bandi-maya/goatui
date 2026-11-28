"use client";

import * as React from "react";

const qs = [
  { q: "Can I copy components freely?", a: "Yes. Copy, edit and ship them in your own projects." },
  { q: "Do components support dark mode?", a: "Every component reads theme variables, so it follows the active theme." },
  { q: "Is there a package to install?", a: "No. Each component is a single file you paste in." },
];

export default function FaqVoting() {
  const [open, setOpen] = React.useState<number | null>(0);
  const [votes, setVotes] = React.useState<Record<number, number>>({});
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {qs.map((x, i) => (
            <li key={x.q} className="p-3 @xl:p-4">
              <div className="flex items-start gap-2">
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}
                  className="min-h-10 flex-1 text-left text-sm font-medium break-words transition-opacity duration-150 hover:opacity-80 active:scale-[0.99]">{x.q}</button>
                <button type="button" aria-label={`Upvote ${x.q}`} onClick={() => setVotes((v) => ({ ...v, [i]: (v[i] ?? 0) + 1 }))}
                  className="min-h-10 min-w-10 rounded-lg border border-border px-2 text-xs tabular-nums transition-transform duration-150 active:scale-[0.94]">+{votes[i] ?? 0}</button>
              </div>
              <div className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-sm text-muted-foreground break-words">{x.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
