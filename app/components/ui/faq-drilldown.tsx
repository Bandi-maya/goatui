"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const qa = [
  { q: "How do I install it?", a: "Copy the file, import it, and you are done." },
  { q: "Can I self-host?", a: "Yes. It is a static site with no server." },
  { q: "Is there a free plan?", a: "Yes. Every component is free to copy." },
];

export default function FaqDrilldown() {
  const [i, setI] = React.useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        {i === null ? (
          <ul className="space-y-2">
            {qa.map((x, k) => (
              <li key={x.q}>
                <button type="button" onClick={() => setI(k)} className="flex w-full items-start justify-between gap-2 rounded-md border border-border bg-card p-2 text-left text-sm transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none @xl:p-3">
                  <span className="min-w-0 break-words">{x.q}</span>
                  <HugeiconsIcon icon={ChevronRightIcon} size={16} className="mt-0.5 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none @xl:p-4">
            <button type="button" onClick={() => setI(null)} className="inline-flex min-h-8 items-center gap-1 text-xs text-muted-foreground transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">
              <HugeiconsIcon icon={ChevronLeftIcon} size={14} />All questions
            </button>
            <h3 className="mt-1 text-sm font-medium break-words">{qa[i].q}</h3>
            <p className="mt-1 text-sm text-muted-foreground break-words">{qa[i].a}</p>
          </div>
        )}
      </div>
    </section>
  );
}
