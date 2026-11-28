"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqExpandAll() {
  const [open, setOpen] = React.useState<boolean[]>(qa.map(() => false));
  const all = open.every(Boolean);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <button type="button" onClick={() => setOpen(qa.map(() => !all))} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{all ? "Collapse all" : "Expand all"}</button>
        <div className="mt-3 space-y-2">
          {qa.map(([q, a], i) => (
            <details key={q} open={open[i]} onToggle={(e) => { const v = e.currentTarget.open; setOpen((o) => (o[i] === v ? o : o.map((x, j) => (j === i ? v : x)))); }} className="rounded-md border border-border bg-card p-3">
              <summary className="cursor-pointer text-sm font-medium break-words">{q}</summary>
              <p className="mt-1 text-xs text-muted-foreground break-words">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
