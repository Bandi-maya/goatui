"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt, and the defaults were right for us.", "Lena"],
  ["Looks like our own code.", "Omar"],
];

export default function TestimonialsTextSize() {
  const [big, setBig] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <button
          type="button"
          role="switch"
          aria-checked={big}
          onClick={() => setBig(!big)}
          className="rounded-md border border-border bg-card px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
        >
          Large text: {big ? "on" : "off"}
        </button>
        <ul className="mt-3 space-y-2">
          {ITEMS.map(([q, n]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className={`break-words transition-[font-size] duration-200 motion-reduce:transition-none ${big ? "text-lg" : "text-sm"}`}>&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
