"use client";

import * as React from "react";

export default function CtaConditionalField() {
  const [r, setR] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How was setup?</p>
          <div role="radiogroup" aria-label="Rating" className="mt-2 flex flex-wrap gap-0.5 @xl:gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={r === n} onClick={() => setR(n)} className={`size-6 @xl:size-8 rounded-lg border text-xs transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none ${r === n ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n}</button>
            ))}
          </div>
          {r > 0 && r <= 3 && (
            <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none">
              <label htmlFor="ccf" className="block text-xs text-muted-foreground break-words">What went wrong?</label>
              <textarea id="ccf" rows={2} className="mt-1 block w-full resize-none rounded-md border border-border bg-background p-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </div>
          )}
          {r >= 4 && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Glad to hear it.</p>}
        </div>
      </div>
    </section>
  );
}
