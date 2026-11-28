"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast", "We were live in an afternoon and never looked back.", "Lena"],
  ["Clean", "It looks like our own code, not a bolted-on kit.", "Omar"],
  ["Mobile", "Mobile just works with no extra effort.", "Jun"],
  ["Support", "Fixed the same day, with a clear note.", "Ana"],
] as const;

export default function TestimonialsPillQuotes() {
  const [i, setI] = useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Quotes">
          {ITEMS.map(([k], j) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={i === j}
              onClick={() => setI(j)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === j ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {k}
            </button>
          ))}
        </div>
        <figure key={i} className="mt-3 rounded-md border border-border bg-card px-4 py-3 animate-in fade-in duration-300 motion-reduce:animate-none" role="tabpanel">
          <blockquote className="text-sm break-words">&ldquo;{ITEMS[i][1]}&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground">{ITEMS[i][2]}</figcaption>
        </figure>
      </div>
    </section>
  );
}
