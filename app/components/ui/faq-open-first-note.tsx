"use client";

import * as React from "react";

const qs = [["What is the refund window?", "30 days from purchase."], ["Is tax included?", "Tax is added at checkout."], ["Can I get an invoice?", "Yes, from Billing."]];

export default function FaqOpenFirstNote() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="space-y-1.5">
          {qs.map(([q, a], i) => (
            <div key={q} className={`rounded-md border ${open === i ? "border-primary bg-secondary" : "border-border bg-card"}`}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(i)} className="min-h-10 w-full px-3 py-2 text-left text-sm font-medium break-words">{q}</button>
              {open === i && <p className="px-3 pb-3 text-xs text-muted-foreground break-words">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
