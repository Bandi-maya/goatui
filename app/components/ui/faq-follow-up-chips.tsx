"use client";

import { useState } from "react";

const Q: Record<string, [string, string[]]> = {
  "How does billing work?": ["You are billed monthly on the day you sign up.", ["Can I change the day?", "Where are invoices?"]],
  "Can I change the day?": ["Yes. Pick a new billing day in Billing settings.", ["How does billing work?"]],
  "Where are invoices?": ["Under Billing, then Invoices. Each one is a PDF.", ["How does billing work?"]],
};

export default function FaqFollowUpChips() {
  const [q, setQ] = useState("How does billing work?");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4" aria-live="polite">
          <p className="text-sm font-medium break-words">{q}</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">{Q[q][0]}</p>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Related</p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {Q[q][1].map((k) => (
            <button key={k} type="button" onClick={() => setQ(k)} className="rounded-md border border-border bg-card px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{k}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
