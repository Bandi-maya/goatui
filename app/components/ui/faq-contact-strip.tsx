"use client";

import * as React from "react";

const items = [
  ["Do you offer discounts?", "Yes, for students and open source projects."],
  ["Is my data private?", "Components run in your app. We never see your data."],
];

export default function FaqContactStrip() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {items.map(([q, a], i) => (
            <li key={q} className="px-3 py-1 @xl:px-4">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="min-h-11 w-full text-left text-sm font-medium break-words">{q}</button>
              <div className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-sm text-muted-foreground break-words"><span className="block pb-3">{a}</span></p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md bg-secondary p-3">
          <p className="text-sm break-words">Still unsure?</p>
          <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium transition-transform duration-150 active:scale-[0.96]">Email us</a>
        </div>
      </div>
    </section>
  );
}
