"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const q = [["Fast to adopt.", "Ira, Designer"], ["Looks like our brand.", "Tom, Founder"], ["Easy to maintain.", "Uma, Developer"]];

export default function TestimonialsPairSwap() {
  const [i, setI] = React.useState(0);
  const go = (d: number) => setI((i + d + q.length) % q.length);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure key={i} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none @xl:p-4">
          <blockquote className="text-sm break-words">{q[i][0]}</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">{q[i][1]}</figcaption>
        </figure>
        <div className="mt-2 flex items-center gap-2">
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95]"><HugeiconsIcon icon={ChevronLeftIcon} size={16} /></button>
          <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{i + 1} / {q.length}</span>
          <button type="button" aria-label="Next" onClick={() => go(1)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95]"><HugeiconsIcon icon={ChevronRightIcon} size={16} /></button>
        </div>
      </div>
    </section>
  );
}
