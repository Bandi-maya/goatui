"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqStillStuckNudge() {
  const [seen, setSeen] = React.useState<number[]>([]);
  const [open, setOpen] = React.useState<number | null>(null);
  const pick = (i: number) => {
    setOpen(open === i ? null : i);
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="space-y-2">
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === i} onClick={() => pick(i)} className="text-left text-sm font-medium break-words">{q}</button>
              {open === i && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>}
            </div>
          ))}
        </div>
        {seen.length >= 2 && (
          <div role="status" className="mt-3 rounded-md border border-border p-3 animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none">
            <p className="text-xs text-muted-foreground break-words">Still stuck?</p>
            <button type="button" className="mt-1 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Contact us</button>
          </div>
        )}
      </div>
    </section>
  );
}
