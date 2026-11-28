"use client";

import { useState } from "react";

const ITEMS = [
  ["Set up in an afternoon.", "Lena", "2 days ago", "Nov 26, 2026"],
  ["Looks like our own code.", "Omar", "3 weeks ago", "Nov 7, 2026"],
  ["Mobile just works.", "Jun", "5 months ago", "Jun 18, 2026"],
];

export default function TestimonialsRelativeTime() {
  const [exact, setExact] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <button
          type="button"
          aria-pressed={exact}
          onClick={() => setExact(!exact)}
          className="rounded-md border border-border bg-card px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
        >
          {exact ? "Show relative dates" : "Show exact dates"}
        </button>
        <ul className="mt-3 space-y-2">
          {ITEMS.map(([q, n, rel, abs]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 flex flex-wrap gap-x-2 text-xs text-muted-foreground">
                <span>{n}</span>
                <time>{exact ? abs : rel}</time>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
