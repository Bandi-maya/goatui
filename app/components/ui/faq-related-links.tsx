"use client";

import * as React from "react";

const items = [
  { q: "How do I reset my password?", a: "Use the reset link on the sign-in page.", rel: ["Change my email", "Enable two-step sign-in"] },
  { q: "Where are invoices?", a: "Under Billing, then History.", rel: ["Update card details"] },
];

export default function FaqRelatedLinks() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.map((x, i) => (
            <li key={x.q} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="min-h-11 w-full px-3 py-2 text-left text-sm font-medium break-words transition-transform duration-150 active:scale-[0.99]">{x.q}</button>
              {open === i && (
                <div className="px-3 pb-3 animate-in fade-in motion-reduce:animate-none">
                  <p className="text-sm text-muted-foreground break-words">{x.a}</p>
                  <p className="mt-2 text-[11px] uppercase tracking-wide text-muted-foreground">Related</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {x.rel.map((r) => <li key={r}><a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-8 items-center rounded-full border border-border px-3 py-1 text-xs transition-colors duration-150 hover:bg-secondary">{r}</a></li>)}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
