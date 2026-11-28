"use client";

import * as React from "react";

const qs = ["How do I log in?", "How do I log out?", "Where is my receipt?", "How do I add a card?"];

export default function FaqQuestionCount() {
  const [q, setQ] = React.useState("");
  const shown = qs.filter((x) => x.toLowerCase().includes(q.toLowerCase()));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <label htmlFor="faq-n" className="sr-only">Filter</label>
        <input id="faq-n" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter" className="block min-h-9 w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm" />
        <p role="status" className="mt-1 text-xs text-muted-foreground tabular-nums">{shown.length} of {qs.length} shown</p>
        <ul className="mt-1 space-y-1.5">{shown.map((x) => <li key={x} className="rounded-md border border-border bg-card px-3 py-2 text-xs break-words">{x}</li>)}</ul>
      </div>
    </section>
  );
}
