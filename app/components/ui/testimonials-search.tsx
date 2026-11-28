"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena"],
  ["Looks like our own code.", "Omar"],
  ["Mobile just works.", "Jun"],
  ["Great support team.", "Ana"],
];

export default function TestimonialsSearch() {
  const [q, setQ] = useState("");
  const shown = ITEMS.filter(([t, n]) => (t + n).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <input
          type="search"
          aria-label="Search reviews"
          placeholder="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full rounded-md border border-border bg-card px-3 py-2 text-sm"
        />
        <ul className="mt-3 space-y-2" aria-live="polite">
          {shown.map(([t, n]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{t}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}</p>
            </li>
          ))}
          {shown.length === 0 && <li className="text-sm text-muted-foreground">No reviews match.</li>}
        </ul>
      </div>
    </section>
  );
}
