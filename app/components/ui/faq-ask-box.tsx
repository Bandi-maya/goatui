"use client";

import * as React from "react";

const qs = ["How do I install it?", "Can I change the colours?", "Is it free?"];

export default function FaqAskBox() {
  const [q, setQ] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const hits = q.trim() ? qs.filter((x) => x.toLowerCase().includes(q.trim().toLowerCase())) : [];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <form onSubmit={(e) => { e.preventDefault(); if (q.trim() && !hits.length) setSent(true); }}>
          <label className="block text-sm font-medium" htmlFor="ask">Ask a question</label>
          <input id="ask" value={q} onChange={(e) => { setQ(e.target.value); setSent(false); }} className="mt-1.5 min-h-10 w-full rounded-lg border border-border bg-card px-3 text-sm" placeholder="Type here" />
        </form>
        <ul className="mt-3 space-y-1.5">
          {hits.map((h) => <li key={h} className="rounded-lg border border-border bg-card px-3 py-2 text-sm break-words">{h}</li>)}
        </ul>
        {q.trim() && !hits.length && (
          <div className="mt-3 rounded-lg border border-border bg-card p-3">
            <p className="text-sm break-words">No match yet. Send it to us?</p>
            <button type="button" onClick={() => setSent(true)} className="mt-2 min-h-9 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Send question</button>
          </div>
        )}
        <p role="status" className="mt-2 min-h-5 text-xs text-muted-foreground">{sent ? "Thanks, we will reply by email." : ""}</p>
      </div>
    </section>
  );
}
