"use client";

import * as React from "react";

const qs = ["How do I reset my password?", "Where are my invoices?", "How do I cancel?"];

export default function FaqSearchEmpty() {
  const [q, setQ] = React.useState("");
  const shown = qs.filter((x) => x.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <label htmlFor="faq-q" className="sr-only">Search questions</label>
        <input id="faq-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="block min-h-9 w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm" />
        {shown.length ? (
          <ul className="mt-2 space-y-1.5">{shown.map((x) => <li key={x} className="rounded-md border border-border bg-card px-3 py-2 text-xs break-words">{x}</li>)}</ul>
        ) : (
          <p role="status" className="mt-2 rounded-md border border-border bg-card p-3 text-xs text-muted-foreground break-words">Nothing matches. Try another word.</p>
        )}
      </div>
    </section>
  );
}
