"use client";

import { useState } from "react";

const ITEMS = [
  ["Set up in an afternoon.", "Lena"],
  ["Looks like our own code.", "Omar"],
  ["Mobile just works.", "Jun"],
];

export default function TestimonialsFocusCard() {
  const [f, setF] = useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {ITEMS.map(([q, n], i) => (
            <li key={n}>
              <button
                type="button"
                aria-pressed={f === i}
                onClick={() => setF(f === i ? null : i)}
                className={`w-full rounded-md border bg-card px-4 py-3 text-left transition-[transform,opacity,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-none ${f === i ? "border-primary" : "border-border"} ${f !== null && f !== i ? "opacity-40" : ""}`}
              >
                <span className="block text-sm break-words">&ldquo;{q}&rdquo;</span>
                <span className="mt-1 block text-xs text-muted-foreground">{n}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
