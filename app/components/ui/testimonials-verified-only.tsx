"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const items = [
  { n: "Asha", q: "Saved us a week.", v: true },
  { n: "Ben", q: "Clean and simple.", v: false },
  { n: "Cara", q: "Works as promised.", v: true },
];

export default function TestimonialsVerifiedOnly() {
  const [only, setOnly] = React.useState(false);
  const list = only ? items.filter((i) => i.v) : items;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <button type="button" role="switch" aria-checked={only} onClick={() => setOnly((v) => !v)} className="flex min-h-8 items-center gap-2 text-sm transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">
          <span aria-hidden className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 motion-reduce:transition-none ${only ? "border-transparent bg-primary" : "border-border bg-muted"}`}>
            <span className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-background shadow-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${only ? "translate-x-4" : ""}`} />
          </span>
          <span className="text-left">Verified only</span>
        </button>
        <ul className="mt-3 space-y-2">
          {list.map((i) => (
            <li key={i.n} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">{i.q}</p>
              <p className="mt-1 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">{i.n}{i.v && <span className="inline-flex items-center gap-0.5 whitespace-nowrap"><HugeiconsIcon icon={Tick02Icon} size={12} />Verified</span>}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
