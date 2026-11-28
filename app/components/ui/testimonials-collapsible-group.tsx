"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon } from "@hugeicons/core-free-icons";

const groups = [
  { name: "Startups", quotes: ["Live in a day.", "Cut our costs."] },
  { name: "Agencies", quotes: ["Clients love the speed."] },
];

export default function TestimonialsCollapsibleGroup() {
  const [open, setOpen] = React.useState<string | null>("Startups");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {groups.map((g) => {
            const o = open === g.name;
            return (
              <li key={g.name} className="rounded-md border border-border bg-card">
                <button type="button" aria-expanded={o} onClick={() => setOpen(o ? null : g.name)} className="flex min-h-8 w-full items-center justify-between gap-2 p-2 text-left text-sm font-medium transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none @xl:p-3">
                  <span className="break-words">{g.name} ({g.quotes.length})</span>
                  <HugeiconsIcon icon={ChevronRightIcon} size={16} className={`shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${o ? "rotate-90" : ""}`} />
                </button>
                {o && (
                  <ul className="space-y-1 px-2 pb-2 animate-in fade-in duration-200 motion-reduce:animate-none @xl:px-3 @xl:pb-3">
                    {g.quotes.map((q) => <li key={q} className="text-sm text-muted-foreground break-words">&ldquo;{q}&rdquo;</li>)}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
