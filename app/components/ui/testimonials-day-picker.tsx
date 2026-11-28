"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const days = [
  { d: "Mon", q: "Setup took ten minutes.", a: "Priya, Ops" },
  { d: "Tue", q: "Support answered at once.", a: "Tom, Design" },
  { d: "Wed", q: "We dropped two tools.", a: "Ana, Product" },
  { d: "Thu", q: "Billing is finally clear.", a: "Lee, Finance" },
  { d: "Fri", q: "The team uses it daily.", a: "Sam, Eng" },
];

export default function TestimonialsDayPicker() {
  const [i, setI] = React.useState(0);
  const t = days[i];
  const btn = "grid size-6 place-items-center rounded-md border border-border transition-transform duration-150 active:scale-[0.9] disabled:opacity-40 motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-xs text-muted-foreground">Quote of the day, {t.d}</p>
          <blockquote key={i} className="mt-1 text-sm break-words animate-in fade-in duration-200 motion-reduce:animate-none">&ldquo;{t.q}&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">{t.a}</figcaption>
          <div className="mt-2 flex gap-0.5">
            <button type="button" aria-label="Previous day" disabled={i === 0} onClick={() => setI(i - 1)} className={btn}><HugeiconsIcon icon={ChevronLeftIcon} size={14} /></button>
            <button type="button" aria-label="Next day" disabled={i === days.length - 1} onClick={() => setI(i + 1)} className={btn}><HugeiconsIcon icon={ChevronRightIcon} size={14} /></button>
          </div>
        </figure>
      </div>
    </section>
  );
}
