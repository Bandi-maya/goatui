"use client";

import * as React from "react";

const qa = [["Is it free?", "Yes, free to copy."], ["Can I edit it?", "Yes, it is plain code."], ["Is it responsive?", "Yes, down to 360 pixels."]];

export default function FaqRecentlyViewed() {
  const [open, setOpen] = React.useState<number | null>(null);
  const [seen, setSeen] = React.useState<number[]>([]);
  const pick = (i: number) => {
    setOpen(i);
    setSeen((s) => [i, ...s.filter((x) => x !== i)].slice(0, 2));
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="space-y-2">
          {qa.map(([q, a], i) => (
            <div key={q} className="rounded-md border border-border bg-card p-3">
              <button type="button" aria-expanded={open === i} onClick={() => pick(i)} className="text-left text-sm font-medium break-words active:scale-[0.99] transition-transform duration-150 motion-reduce:transition-none">{q}</button>
              {open === i && <p className="mt-1 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{a}</p>}
            </div>
          ))}
        </div>
        {seen.length > 0 && (
          <p className="mt-3 text-xs text-muted-foreground break-words">Recently viewed: {seen.map((i) => qa[i][0]).join(", ")}</p>
        )}
      </div>
    </section>
  );
}
