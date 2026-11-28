"use client";

import * as React from "react";

const qs = ["How do I update my card?", "How do I add a teammate?", "How do I export data?"];

export default function FaqKeywordHighlight() {
  const [q, setQ] = React.useState("add");
  const hi = (s: string) => {
    const i = q ? s.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) return s;
    return <>{s.slice(0, i)}<mark className="rounded bg-secondary px-0.5 text-foreground">{s.slice(i, i + q.length)}</mark>{s.slice(i + q.length)}</>;
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <label htmlFor="faq-hi" className="sr-only">Keyword</label>
        <input id="faq-hi" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Keyword" className="block min-h-9 w-full rounded-lg border border-border bg-background px-3 py-1.5 text-sm" />
        <ul className="mt-2 space-y-1.5">{qs.map((s) => <li key={s} className="rounded-md border border-border bg-card px-3 py-2 text-xs break-words">{hi(s)}</li>)}</ul>
      </div>
    </section>
  );
}
