"use client";

import * as React from "react";

const MAX = 60;

export default function FaqAskCharCount() {
  const [v, setV] = React.useState("");
  const left = MAX - v.length;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <label htmlFor="faq-q" className="text-sm font-medium break-words">Ask a question</label>
        <textarea id="faq-q" rows={3} maxLength={MAX} value={v} onChange={(e) => setV(e.target.value)} placeholder="Type here" className="mt-2 block w-full resize-none rounded-md border border-border bg-card p-2 text-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none" />
        <p aria-live="polite" className={`mt-1 text-xs whitespace-nowrap tabular-nums ${left <= 10 ? "text-foreground font-medium" : "text-muted-foreground"}`}>{left} characters left</p>
      </div>
    </section>
  );
}
