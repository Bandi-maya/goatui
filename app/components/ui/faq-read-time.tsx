"use client";

import * as React from "react";

const items = [
  { q: "How does billing work?", a: "You are billed monthly on the day you subscribe. Cancel any time from settings and keep access until the period ends.", min: 1 },
  { q: "Can I export my data?", a: "Yes. Export everything as JSON or CSV from the account page.", min: 1 },
];

export default function FaqReadTime() {
  const [open, setOpen] = React.useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.map((x, i) => (
            <li key={x.q} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-11 w-full flex-wrap items-baseline gap-x-2 px-3 py-2 text-left transition-transform duration-150 active:scale-[0.99]">
                <span className="text-sm font-medium break-words">{x.q}</span>
                <span className="text-[11px] text-muted-foreground">{x.min} min read</span>
              </button>
              {open === i && <p className="px-3 pb-3 text-sm text-muted-foreground break-words animate-in fade-in motion-reduce:animate-none">{x.a}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
