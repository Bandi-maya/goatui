"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqEscapeCloses() {
  const [open, setOpen] = React.useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="mb-2 text-xs text-muted-foreground break-words">Press Escape to close.</p>
        <div className="space-y-2" onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }}>
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="text-left text-sm font-medium break-words">{q}</button>
              {open === i && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
