"use client";

import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const ITEMS = [
  ["Set up in an afternoon.", "Lena"],
  ["Looks like our own code.", "Omar"],
  ["Mobile just works.", "Jun"],
];

export default function TestimonialsChevronCarousel() {
  const [i, setI] = useState(0);
  const btn = "flex size-6 items-center justify-center rounded-md border border-border transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none @xl:size-8";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <figure key={i} className="rounded-md border border-border bg-card px-4 py-3 animate-in fade-in duration-300 motion-reduce:animate-none" aria-live="polite">
          <blockquote className="text-sm break-words">&ldquo;{ITEMS[i][0]}&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground">{ITEMS[i][1]}</figcaption>
        </figure>
        <div className="mt-3 flex items-center gap-2">
          <button type="button" aria-label="Previous" disabled={i === 0} onClick={() => setI(i - 1)} className={btn}>
            <HugeiconsIcon icon={ChevronLeftIcon} size={14} />
          </button>
          <span className="text-xs tabular-nums text-muted-foreground">{i + 1} / {ITEMS.length}</span>
          <button type="button" aria-label="Next" disabled={i === ITEMS.length - 1} onClick={() => setI(i + 1)} className={btn}>
            <HugeiconsIcon icon={ChevronRightIcon} size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
