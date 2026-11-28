"use client";

import * as React from "react";

const full = "We moved our whole marketing site over in a weekend. The sections follow our theme, the code is easy to read, and the team now edits pages without asking engineering for help.";

export default function TestimonialsExpandQuote() {
  const [open, setOpen] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote className="text-sm break-words">{open ? full : "We moved our whole marketing site over in a weekend."}</blockquote>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-2 min-h-8 whitespace-nowrap text-xs text-muted-foreground underline underline-offset-2 transition-colors duration-150 hover:text-foreground">{open ? "Show less" : "Read more"}</button>
          <figcaption className="mt-1 text-xs text-muted-foreground break-words">Sam Okafor, Marketing lead</figcaption>
        </figure>
      </div>
    </section>
  );
}
