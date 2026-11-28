"use client";

import * as React from "react";

const items = [
  ["How do I report a bug?", "Open an issue on the repository with steps to reproduce it."],
  ["Can I contribute a component?", "Yes. Send a pull request with one file per component."],
  ["Where is the changelog?", "Each release is listed on the releases page."],
];

export default function FaqOpenOne() {
  const [open, setOpen] = React.useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" aria-orientation="vertical" className="space-y-2">
          {items.map(([q, a], i) => (
            <div key={q} className={`rounded-md border bg-card transition-colors duration-200 ${open === i ? "border-primary" : "border-border"}`}>
              <button role="tab" aria-selected={open === i} onClick={() => setOpen(open === i ? null : i)} className="min-h-11 w-full px-3 py-2 text-left text-sm font-medium break-words transition-transform duration-150 active:scale-[0.99]">{q}</button>
              <div className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-3 text-sm text-muted-foreground break-words"><span className="block pb-3">{a}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
