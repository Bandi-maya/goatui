"use client";

import * as React from "react";

const items = [["Asha", "Head of Design, Northwind", "Saved us a week."], ["Ben", "CTO, Globex", "Clean and simple."]];

export default function TestimonialsNameRevealRole() {
  const [open, setOpen] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.map(([n, r, q]) => (
            <li key={n} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">{q}</p>
              <button type="button" aria-expanded={open === n} onClick={() => setOpen(open === n ? null : n)} className="mt-1 text-xs underline underline-offset-2 transition-opacity duration-150 active:opacity-70 motion-reduce:transition-none">{n}</button>
              {open === n && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{r}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
