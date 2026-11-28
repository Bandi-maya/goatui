"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

const qs = ["How do I install it?", "Can I self-host?", "Is there a free plan?"];

export default function FaqBookmarkQuestion() {
  const [saved, setSaved] = React.useState<string[]>([]);
  const toggle = (q: string) => setSaved((s) => (s.includes(q) ? s.filter((x) => x !== q) : [...s, q]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {qs.map((q) => {
            const on = saved.includes(q);
            return (
              <li key={q} className="flex items-start justify-between gap-2 rounded-md border border-border bg-card p-2 @xl:p-3">
                <span className="min-w-0 break-words text-sm">{q}</span>
                <button type="button" aria-pressed={on} aria-label={`Save ${q}`} onClick={() => toggle(q)} className={`grid size-6 shrink-0 place-items-center rounded-md transition-[transform,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.9] motion-reduce:transition-none ${on ? "text-primary" : "text-muted-foreground"}`}>
                  <HugeiconsIcon icon={StarIcon} size={16} fill={on ? "currentColor" : "none"} />
                </button>
              </li>
            );
          })}
        </ul>
        <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Saved: {saved.length}</p>
      </div>
    </section>
  );
}
