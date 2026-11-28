"use client";

import * as React from "react";

const qs = ["How do I install it?", "Can I self-host?", "Is there a free plan?"];

export default function FaqMarkRead() {
  const [read, setRead] = React.useState<string[]>([]);
  const toggle = (q: string) => setRead((r) => (r.includes(q) ? r.filter((x) => x !== q) : [...r, q]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p role="status" className="mb-2 text-xs text-muted-foreground">{qs.length - read.length} unread</p>
        <ul className="space-y-2">
          {qs.map((q) => {
            const r = read.includes(q);
            return (
              <li key={q}>
                <button type="button" aria-pressed={r} onClick={() => toggle(q)} className="flex w-full items-start gap-2 rounded-md border border-border bg-card p-2 text-left transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none @xl:p-3">
                  <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full transition-colors duration-150 motion-reduce:transition-none ${r ? "bg-border" : "bg-primary"}`} />
                  <span className={`min-w-0 break-words text-sm ${r ? "text-muted-foreground" : "font-medium"}`}>{q}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
