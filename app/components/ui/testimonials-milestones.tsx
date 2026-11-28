"use client";

import * as React from "react";

const ms = [
  ["Week 1", "Set up the team."],
  ["Month 1", "Cut meetings by half."],
  ["Month 3", "Shipped two launches."],
];

export default function TestimonialsMilestones() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ol className="space-y-2">
            {ms.map((m, k) => (
              <li key={m[0]} className={`flex gap-2 transition-opacity duration-200 motion-reduce:transition-none ${k <= i ? "opacity-100" : "opacity-40"}`}>
                <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${k <= i ? "bg-primary" : "bg-border"}`} />
                <div className="min-w-0"><p className="text-xs font-medium">{m[0]}</p><p className="text-xs text-muted-foreground break-words">{m[1]}</p></div>
              </li>
            ))}
          </ol>
          <button type="button" disabled={i === ms.length - 1} onClick={() => setI(i + 1)} className="mt-3 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">Next step</button>
        </div>
      </div>
    </section>
  );
}
