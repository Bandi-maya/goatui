"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."], ["Cara", "Works as promised."]];

export default function TestimonialsPinFavorite() {
  const [pin, setPin] = React.useState<string | null>(null);
  const list = [...items].sort((a, b) => Number(b[0] === pin) - Number(a[0] === pin));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {list.map(([n, q]) => (
            <li key={n} className="flex items-start justify-between gap-2 rounded-md border border-border bg-card p-3">
              <div className="min-w-0">
                <p className="text-sm break-words">{q}</p>
                <p className="mt-1 text-xs text-muted-foreground break-words">{n}</p>
              </div>
              <button type="button" aria-label={`Pin ${n}`} aria-pressed={pin === n} onClick={() => setPin(pin === n ? null : n)} className={`grid size-8 shrink-0 place-items-center rounded-lg border transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] motion-reduce:transition-none ${pin === n ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}><HugeiconsIcon icon={StarIcon} size={16} /></button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
