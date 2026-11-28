"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { MinusSignIcon, PlusSignIcon } from "@hugeicons/core-free-icons";

const ITEMS = [
  ["Fast to adopt.", "Lena"],
  ["Looks like our own code.", "Omar"],
  ["Mobile just works.", "Jun"],
  ["Great defaults.", "Ana"],
  ["Easy to theme.", "Tom"],
];

export default function TestimonialsCountStepper() {
  const [n, setN] = useState(2);
  const btn = `grid size-6 place-items-center rounded-md border border-border transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none disabled:opacity-40 @xl:size-8`;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="whitespace-nowrap text-sm">Show quotes</span>
          <span className="flex items-center gap-1.5">
            <button type="button" aria-label="Show fewer" disabled={n <= 1} onClick={() => setN(n - 1)} className={btn}><HugeiconsIcon icon={MinusSignIcon} size={14} /></button>
            <span className="w-5 text-center text-sm tabular-nums">{n}</span>
            <button type="button" aria-label="Show more" disabled={n >= ITEMS.length} onClick={() => setN(n + 1)} className={btn}><HugeiconsIcon icon={PlusSignIcon} size={14} /></button>
          </span>
        </div>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {ITEMS.slice(0, n).map(([q, a]) => (
            <li key={a} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
