"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."], ["Cara", "Works as promised."]];

export default function TestimonialsArrowKeys() {
  const [i, setI] = React.useState(0);
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div tabIndex={0} role="group" aria-label="Testimonials, use left and right arrow keys" onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }} className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
            <blockquote key={i} className="text-sm break-words animate-in fade-in duration-200 motion-reduce:animate-none">{items[i][1]}</blockquote>
            <figcaption className="mt-1 text-xs text-muted-foreground break-words">{items[i][0]}</figcaption>
          </figure>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95] motion-reduce:transition-none"><HugeiconsIcon icon={ChevronLeftIcon} size={16} /></button>
          <button type="button" aria-label="Next" onClick={() => go(1)} className="grid size-8 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95] motion-reduce:transition-none"><HugeiconsIcon icon={ChevronRightIcon} size={16} /></button>
        </div>
      </div>
    </section>
  );
}
