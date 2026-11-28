"use client";

import { useState } from "react";

const notes = [
  { n: "Asha", q: "Saved us a week.", r: "-rotate-2" },
  { n: "Ben", q: "Clean and simple.", r: "rotate-1" },
  { n: "Cara", q: "Works as promised.", r: "-rotate-1" },
];

export default function TestimonialsStickyNotes() {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid gap-3 @xl:grid-cols-3">
          {notes.map((x) => (
            <li key={x.n}>
              <button type="button" aria-pressed={sel === x.n} onClick={() => setSel(sel === x.n ? null : x.n)} className={`w-full rounded-md border p-3 text-left transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${sel === x.n ? "scale-[1.03] rotate-0 border-primary bg-card" : `${x.r} border-border bg-secondary`}`}>
                <p className="text-sm break-words">{x.q}</p>
                <p className="mt-1.5 text-xs text-muted-foreground break-words">{x.n}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
