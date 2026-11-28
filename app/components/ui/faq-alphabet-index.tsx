"use client";

import { useState } from "react";

const QS = [
  ["Billing cycle", "Billed monthly or yearly."],
  ["Cancel", "Cancel any time in settings."],
  ["Export", "Download all data as CSV."],
  ["Invite", "Add teammates by email."],
  ["Refund", "Full refund within 30 days."],
  ["Support", "Replies within one day."],
];

export default function FaqAlphabetIndex() {
  const letters = Array.from(new Set(QS.map(([q]) => q[0])));
  const [letter, setLetter] = useState<string | null>(null);
  const shown = letter ? QS.filter(([q]) => q[0] === letter) : QS;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by letter">
          {letters.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={letter === l}
              onClick={() => setLetter(letter === l ? null : l)}
              className={`size-6 rounded-md border text-xs font-medium transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none @xl:size-8 @xl:text-sm ${letter === l ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {shown.map(([q, a]) => (
            <li key={q} className="px-4 py-3">
              <p className="text-sm font-medium break-words">{q}</p>
              <p className="mt-0.5 text-sm text-muted-foreground break-words">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
