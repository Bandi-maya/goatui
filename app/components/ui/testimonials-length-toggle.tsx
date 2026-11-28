"use client";

import * as React from "react";

export default function TestimonialsLengthToggle() {
  const [full, setFull] = React.useState(false);
  const opts = [[false, "Short"], [true, "Full"]] as const;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="group" aria-label="Quote length" className="flex flex-wrap gap-2">
            {opts.map(([k, l]) => (
              <button key={l} type="button" aria-pressed={full === k} onClick={() => setFull(k)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${full === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
            ))}
          </div>
          <blockquote className="mt-2 text-sm break-words">
            &ldquo;Setup took ten minutes.{full ? " We moved three teams over in a week, and support replied within the hour every time we asked." : ""}&rdquo;
          </blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground">Priya, Ops</figcaption>
        </figure>
      </div>
    </section>
  );
}
