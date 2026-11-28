"use client";

import * as React from "react";

const qs = [
  ["We shipped twice as fast.", "Priya"],
  ["Support answered in minutes.", "Tom"],
  ["The best tool we adopted.", "Ana"],
];

export default function TestimonialsCardDeck() {
  const [top, setTop] = React.useState(0);
  const order = qs.map((_, k) => (top + k) % qs.length);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="relative pb-6">
          {order.map((idx, depth) => (
            <figure key={qs[idx][1]} aria-hidden={depth !== 0} className={`rounded-md border border-border bg-card p-3 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none @xl:p-4 ${depth === 0 ? "relative" : "absolute inset-x-0 top-0"}`} style={{ transform: `translateY(${depth * 10}px) scale(${1 - depth * 0.04})`, opacity: depth > 1 ? 0 : 1, zIndex: qs.length - depth }}>
              <blockquote className={`text-sm break-words transition-opacity duration-300 motion-reduce:transition-none ${depth === 0 ? "" : "opacity-0"}`}>&ldquo;{qs[idx][0]}&rdquo;</blockquote>
              <figcaption className={`mt-1 text-xs text-muted-foreground transition-opacity duration-300 motion-reduce:transition-none ${depth === 0 ? "" : "opacity-0"}`}>{qs[idx][1]}</figcaption>
            </figure>
          ))}
        </div>
        <button type="button" onClick={() => setTop((top + 1) % qs.length)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Next card</button>
      </div>
    </section>
  );
}
