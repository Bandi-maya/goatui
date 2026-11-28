"use client";

import * as React from "react";

const items = [
  { q: "It cut our UI work in half.", by: "Priya, PM" },
  { q: "Finally a kit that respects my theme.", by: "Leo, Developer" },
  { q: "Accessible out of the box.", by: "Ana, Engineer" },
];

export default function TestimonialsPager() {
  const [i, setI] = React.useState(0);
  const b = "min-h-9 rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.96] disabled:opacity-40";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="min-h-28 rounded-md border border-border bg-card p-4">
          <blockquote key={i} className="text-sm break-words animate-in fade-in motion-reduce:animate-none">&ldquo;{items[i].q}&rdquo;</blockquote>
          <figcaption className="mt-2 text-xs text-muted-foreground">{items[i].by}</figcaption>
        </figure>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" disabled={i === 0} onClick={() => setI(i - 1)} className={b}>Previous</button>
          <button type="button" disabled={i === items.length - 1} onClick={() => setI(i + 1)} className={b}>Next</button>
          <span className="text-xs tabular-nums text-muted-foreground">{i + 1} of {items.length}</span>
        </div>
      </div>
    </section>
  );
}
