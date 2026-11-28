"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronDownIcon } from "@hugeicons/core-free-icons";

const items = [
  ["What does it cost?", "Everything is free to copy and use."],
  ["Can I request a component?", "Yes. Send a request from the contact page."],
  ["Is the code typed?", "Yes. Every file is written in TypeScript."],
];

export default function FaqJumpTop() {
  const [open, setOpen] = React.useState<number[]>([]);
  const all = open.length === items.length;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Questions</h2>
          <button type="button" onClick={() => setOpen(all ? [] : items.map((_, i) => i))} className="min-h-9 rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.96]">{all ? "Collapse all" : "Expand all"}</button>
        </div>
        <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {items.map(([q, a], i) => (
            <li key={q} className="px-3 py-1 @xl:px-4">
              <button type="button" aria-expanded={open.includes(i)} onClick={() => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))} className="flex min-h-11 w-full items-center justify-between gap-2 text-left text-sm font-medium">
                <span className="min-w-0 break-words">{q}</span>
                <HugeiconsIcon icon={ChevronDownIcon} size={16} className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open.includes(i) ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open.includes(i) ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-sm text-muted-foreground break-words"><span className="block pb-3">{a}</span></p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
