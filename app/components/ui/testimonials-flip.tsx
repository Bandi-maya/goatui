"use client";

import * as React from "react";

const items = [
  { name: "Ira Mehta", role: "Designer", quote: "The details feel considered." },
  { name: "Kabir Rao", role: "Developer", quote: "Pasted it in and it just worked." },
];

export default function TestimonialsFlip() {
  const [flipped, setFlipped] = React.useState<number[]>([]);
  const toggle = (i: number) => setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid grid-cols-1 gap-3 @xl:grid-cols-2">
          {items.map((t, i) => (
            <li key={t.name}>
              <button type="button" aria-pressed={flipped.includes(i)} onClick={() => toggle(i)}
                className="min-h-24 w-full rounded-md border border-border bg-card p-4 text-left transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
                {flipped.includes(i) ? (
                  <>
                    <p className="text-sm font-medium break-words">{t.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{t.role}</p>
                  </>
                ) : (
                  <p className="text-sm break-words">&ldquo;{t.quote}&rdquo;</p>
                )}
                <span className="mt-2 block text-[11px] text-muted-foreground">Tap to {flipped.includes(i) ? "see quote" : "see author"}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
