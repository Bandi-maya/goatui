"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const ITEMS = [
  { q: "It cut our UI build time in half, and our reviewers stopped leaving style comments.", n: "Priya Raman", r: "Frontend lead, Northwind" },
  { q: "The only component source I trust to paste straight into production.", n: "Marcus Webb", r: "Indie developer" },
  { q: "Responsive from 360px up without a single override from us.", n: "Aiko Tanaka", r: "Design engineer, Lumen" },
];

export default function TestimonialSpotlight() {
  const [i, setI] = React.useState(0);
  const go = (d: number) => setI((v) => (v + d + ITEMS.length) % ITEMS.length);
  const t = ITEMS[i];

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-8 @xl:px-6 @xl:py-14">
        <figure key={i} className="[animation:gu-rise_240ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">
          <blockquote className="text-balance break-words text-lg font-medium leading-snug tracking-tight @sm:text-xl @xl:text-3xl">&ldquo;{t.q}&rdquo;</blockquote>
          <figcaption className="mt-5 text-sm @xl:mt-8">
            <span className="font-medium">{t.n}</span>
            <span className="text-muted-foreground"> · {t.r}</span>
          </figcaption>
        </figure>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 @xl:mt-10">
          <div className="flex gap-1.5" role="tablist" aria-label="Testimonials">
            {ITEMS.map((_, k) => (
              <button
                key={k}
                role="tab"
                aria-selected={k === i}
                aria-label={`Show testimonial ${k + 1}`}
                onClick={() => setI(k)}
                className="grid size-6 place-items-center"
              >
                <span className={`h-1.5 rounded-full bg-foreground transition-[width,opacity] duration-200 ${k === i ? "w-6 opacity-100" : "w-1.5 opacity-25"}`} />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {[{ d: -1, icon: ChevronLeftIcon, l: "Previous" }, { d: 1, icon: ChevronRightIcon, l: "Next" }].map((b) => (
              <button
                key={b.l}
                type="button"
                aria-label={b.l}
                onClick={() => go(b.d)}
                className="grid size-10 place-items-center rounded-full @xl:size-11 border border-border bg-card transition-[transform,background-color] duration-150 hover:bg-secondary active:scale-[0.95]"
              >
                <HugeiconsIcon icon={b.icon} size={18} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes gu-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
