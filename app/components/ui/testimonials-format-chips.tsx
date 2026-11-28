"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", "Text"],
  ["Watch how we rebuilt our pricing page.", "Omar", "Video"],
  ["Mobile just works.", "Jun", "Text"],
  ["A walkthrough of our migration.", "Ana", "Video"],
  ["Great defaults.", "Tom", "Audio"],
] as const;
const FORMATS = ["All", "Text", "Video", "Audio"];

export default function TestimonialsFormatChips() {
  const [f, setF] = useState("All");
  const shown = ITEMS.filter((i) => f === "All" || i[2] === f);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Format">
          {FORMATS.map((l) => (
            <button key={l} type="button" role="radio" aria-checked={f === l} onClick={() => setF(l)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${f === l ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{l}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {shown.map(([q, n, t]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">{q}</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}, {t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
