"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

const qs = [["Is it free?", "Yes, every component is free to copy."], ["Which frameworks?", "React with Tailwind classes."], ["Can I contribute?", "Open a pull request any time."]];

export default function FaqChevronList() {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {qs.map(([q, a], i) => (
            <li key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-10 w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm">
                <span className="break-words">{q}</span>
                <HugeiconsIcon icon={ArrowDown01Icon} size={16} className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <p className="px-3 pb-3 text-xs text-muted-foreground break-words">{a}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
