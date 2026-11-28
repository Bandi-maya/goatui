"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."]];

export default function FaqAnswerLoading() {
  const [open, setOpen] = React.useState<number | null>(null);
  const [ready, setReady] = React.useState<number[]>([]);
  const pick = (i: number) => {
    if (open === i) { setOpen(null); return; }
    setOpen(i);
    if (!ready.includes(i)) window.setTimeout(() => setReady((r) => (r.includes(i) ? r : [...r, i])), 800);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="space-y-2">
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === i} onClick={() => pick(i)} className="text-left text-sm font-medium break-words">{q}</button>
              {open === i && (ready.includes(i)
                ? <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>
                : <div aria-hidden className="mt-2 h-2.5 w-3/4 animate-pulse rounded-sm bg-muted motion-reduce:animate-none" />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
