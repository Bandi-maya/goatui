"use client";

import * as React from "react";

const q = [["It paid for itself in a week.", "Noor, Founder"], ["Our pages finally feel consistent.", "Paul, Designer"], ["Setup took ten minutes.", "Rae, Developer"]];

export default function TestimonialsDotPager() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure key={i} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none @xl:p-4">
          <blockquote className="text-sm break-words">{q[i][0]}</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">{q[i][1]}</figcaption>
        </figure>
        <div className="mt-2 flex gap-1" role="tablist" aria-label="Testimonials">
          {q.map((_, k) => (
            <button key={k} type="button" role="tab" aria-selected={i === k} aria-label={`Quote ${k + 1}`} onClick={() => setI(k)} className="grid size-8 place-items-center">
              <span className={`size-2 rounded-full transition-colors duration-150 ${i === k ? "bg-primary" : "bg-border"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
