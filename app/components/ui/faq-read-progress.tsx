"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqReadProgress() {
  const [open, setOpen] = React.useState<number | null>(null);
  const [read, setRead] = React.useState<number[]>([]);
  const pick = (i: number) => {
    setOpen(open === i ? null : i);
    setRead((r) => (r.includes(i) ? r : [...r, i]));
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-xs text-muted-foreground whitespace-nowrap tabular-nums">Read {read.length} of {qa.length}</p>
        <div className="mt-1 h-1.5 rounded-sm bg-muted"><div className="h-full rounded-sm bg-primary transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: `${(read.length / qa.length) * 100}%` }} /></div>
        <div className="mt-3 space-y-2">
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === i} onClick={() => pick(i)} className="text-left text-sm font-medium break-words">{q}</button>
              {open === i && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
