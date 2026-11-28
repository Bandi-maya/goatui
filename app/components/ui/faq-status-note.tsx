"use client";

import * as React from "react";

const items = [
  { q: "Is the service up right now?", a: "All systems are running normally.", tag: "Live" },
  { q: "Where can I see past incidents?", a: "Open the status page and pick the history tab.", tag: "Info" },
  { q: "How do I get outage alerts?", a: "Subscribe by email from the status page.", tag: "Info" },
];

export default function FaqStatusNote() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.map((x, i) => (
            <li key={x.q} className="rounded-md border border-border bg-card">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-11 w-full flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 text-left text-sm font-medium transition-transform duration-150 active:scale-[0.99]">
                <span className="min-w-0 flex-1 break-words">{x.q}</span>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-normal text-muted-foreground">{x.tag}</span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-3 text-sm text-muted-foreground break-words"><span className="block pb-3">{x.a}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
