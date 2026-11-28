"use client";

import * as React from "react";

const qs = [
  ["Live in a day.", "Priya"],
  ["Cut our costs.", "Tom"],
  ["Support is quick.", "Ana"],
  ["Our team loves it.", "Lee"],
  ["Easy to adopt.", "Sam"],
];

export default function TestimonialsScrub() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote key={i} className="text-sm break-words animate-in fade-in duration-150 motion-reduce:animate-none">&ldquo;{qs[i][0]}&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground">{qs[i][1]}</figcaption>
          <label htmlFor="scrub" className="sr-only">Quote</label>
          <input id="scrub" type="range" min={0} max={qs.length - 1} value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-3 w-full accent-primary" />
          <p className="text-xs text-muted-foreground">{i + 1} of {qs.length}</p>
        </figure>
      </div>
    </section>
  );
}
