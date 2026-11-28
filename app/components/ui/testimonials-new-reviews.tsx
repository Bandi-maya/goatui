"use client";

import { useState } from "react";

const ITEMS = [
  ["Set up in an afternoon.", "Lena", true],
  ["Support replied in minutes.", "Omar", true],
  ["Looks like our own code.", "Jun", false],
] as const;

export default function TestimonialsNewReviews() {
  const [seen, setSeen] = useState(false);
  const fresh = seen ? 0 : ITEMS.filter((i) => i[2]).length;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium">Reviews{fresh > 0 && <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">{fresh} new</span>}</p>
          <button
            type="button"
            disabled={seen}
            onClick={() => setSeen(true)}
            className="rounded-md border border-border px-3 py-1.5 text-left text-xs transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            Mark as seen
          </button>
        </div>
        <ul className="mt-3 space-y-2">
          {ITEMS.map(([q, n, isNew]) => (
            <li key={n} className={`rounded-md border px-4 py-3 transition-colors duration-300 motion-reduce:transition-none ${isNew && !seen ? "border-primary bg-muted" : "border-border bg-card"}`}>
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
