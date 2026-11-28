"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

export default function TestimonialsSubmitReview() {
  const [r, setR] = React.useState(0);
  const [sent, setSent] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          {sent ? (
            <p role="status" className="text-sm break-words animate-in fade-in duration-200 motion-reduce:animate-none">Thanks for the {r} star review.</p>
          ) : (
            <>
              <p className="text-sm font-medium break-words">Rate your experience</p>
              <div role="radiogroup" aria-label="Rating" className="mt-2 flex flex-wrap gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={r === n} aria-label={`${n} stars`} onClick={() => setR(n)} className={`grid size-6 @xl:size-8 place-items-center rounded-lg transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.9] motion-reduce:transition-none ${n <= r ? "text-primary" : "text-muted-foreground"}`}><HugeiconsIcon icon={StarIcon} size={16} fill={n <= r ? "currentColor" : "none"} /></button>
                ))}
              </div>
              <button type="button" disabled={!r} onClick={() => setSent(true)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">Submit</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
