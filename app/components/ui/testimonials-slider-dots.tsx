"use client";

import * as React from "react";

const items = [
  ["Simple, fast and good looking.", "Nia, Designer"],
  ["It removed a whole sprint of UI work.", "Omar, Engineer"],
  ["I recommend it to every client.", "Pia, Consultant"],
];

export default function TestimonialsSliderDots() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="min-h-28 rounded-md border border-border bg-card p-4">
          <blockquote key={i} className="text-sm break-words animate-in fade-in motion-reduce:animate-none">&ldquo;{items[i][0]}&rdquo;</blockquote>
          <figcaption className="mt-2 text-xs text-muted-foreground">{items[i][1]}</figcaption>
        </figure>
        <div role="tablist" aria-label="Testimonials" className="mt-2 flex justify-center gap-1">
          {items.map((_, k) => (
            <button key={k} role="tab" aria-selected={k === i} aria-label={`Testimonial ${k + 1}`} onClick={() => setI(k)} className="grid size-8 place-items-center">
              <span className={`size-2 rounded-full transition-colors duration-200 ${k === i ? "bg-primary" : "bg-border"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
