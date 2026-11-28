"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."], ["Cara", "Works as promised."]];

export default function TestimonialsHideUndo() {
  const [hidden, setHidden] = React.useState<string[]>([]);
  const last = hidden[hidden.length - 1];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.filter(([n]) => !hidden.includes(n)).map(([n, q]) => (
            <li key={n} className="flex items-start justify-between gap-2 rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none">
              <div className="min-w-0">
                <p className="text-sm break-words">{q}</p>
                <p className="mt-1 text-xs text-muted-foreground break-words">{n}</p>
              </div>
              <button type="button" aria-label={`Hide ${n}`} onClick={() => setHidden((h) => [...h, n])} className="grid size-8 shrink-0 place-items-center rounded-lg border border-border transition-transform duration-150 active:scale-[0.95] motion-reduce:transition-none"><HugeiconsIcon icon={Cancel01Icon} size={14} /></button>
            </li>
          ))}
        </ul>
        {last && (
          <div role="status" className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground break-words">Hid {last}.</span>
            <button type="button" onClick={() => setHidden((h) => h.slice(0, -1))} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Undo</button>
          </div>
        )}
      </div>
    </section>
  );
}
