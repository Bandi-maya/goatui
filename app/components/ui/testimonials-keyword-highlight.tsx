"use client";

import * as React from "react";

const quotes = [
  "Setup was fast and simple.",
  "Support is fast and kind.",
  "Pricing is clear and fair.",
];
const words = ["fast", "clear", "kind"];

export default function TestimonialsKeywordHighlight() {
  const [w, setW] = React.useState<string | null>(null);
  const render = (q: string) => {
    if (!w) return q;
    return q.split(new RegExp(`(${w})`, "i")).map((p, i) =>
      p.toLowerCase() === w ? <mark key={i} className="rounded-sm bg-primary/20 text-foreground">{p}</mark> : p,
    );
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="group" aria-label="Keyword" className="flex flex-wrap gap-2">
            {words.map((x) => (
              <button key={x} type="button" aria-pressed={w === x} onClick={() => setW(w === x ? null : x)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${w === x ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{x}</button>
            ))}
          </div>
          <ul className="mt-2 space-y-1">
            {quotes.map((q) => <li key={q} className="text-sm text-muted-foreground break-words">&ldquo;{render(q)}&rdquo;</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
