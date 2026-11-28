"use client";

import * as React from "react";

const sug = ["Do you offer refunds?", "Can I change plans?"];

export default function FaqSuggestFill() {
  const [v, setV] = React.useState("");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="sug-q" className="block text-xs text-muted-foreground">Ask a question</label>
          <textarea id="sug-q" rows={2} value={v} onChange={(e) => setV(e.target.value)} className="mt-1 w-full min-w-0 resize-none rounded-lg border border-border bg-background px-2 py-1.5 text-xs" />
          <div className="mt-2 flex flex-wrap gap-2">
            {sug.map((s) => (
              <button key={s} type="button" onClick={() => setV(s)} className="min-h-8 max-w-full break-words rounded-lg border border-border px-3 py-1.5 text-left text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{s}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
