"use client";

import * as React from "react";

const long = "We replaced three internal libraries with this one. Onboarding new developers dropped from a week to a day, and the design stayed consistent across every product we ship.";

export default function TestimonialsReveal() {
  const [open, setOpen] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <blockquote className="text-sm break-words">
            {open ? long : long.slice(0, long.indexOf(". ") + 1) + " "}
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex min-h-8 items-center text-sm font-medium text-primary underline-offset-2 transition-opacity duration-150 hover:underline active:opacity-70">
              {open ? "Show less" : "Read more"}
            </button>
          </blockquote>
          <figcaption className="mt-3 text-xs text-muted-foreground">Dana Ortiz, Engineering lead</figcaption>
        </figure>
      </div>
    </section>
  );
}
