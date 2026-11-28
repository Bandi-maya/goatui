"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkBadge01Icon } from "@hugeicons/core-free-icons";

export default function TestimonialsVerifiedNote() {
  const [open, setOpen] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <blockquote className="text-sm break-words">&ldquo;Worth every minute of setup.&rdquo;</blockquote>
          <figcaption className="mt-1 text-xs text-muted-foreground">Mia, Support</figcaption>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-2 inline-flex min-h-8 items-center gap-1 rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">
            <HugeiconsIcon icon={CheckmarkBadge01Icon} size={14} />Verified
          </button>
          {open && <p className="mt-2 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">We confirmed this customer through their work email.</p>}
        </figure>
      </div>
    </section>
  );
}
