"use client";

import * as React from "react";

const sizes = [
  { l: "1 to 5", t: "About 1 hour." },
  { l: "6 to 20", t: "About half a day." },
  { l: "21 plus", t: "About 2 days." },
];

export default function FaqSetupEstimate() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How long does setup take?</p>
          <p className="mt-1 text-xs text-muted-foreground">Team size</p>
          <div role="radiogroup" aria-label="Team size" className="mt-1 flex flex-wrap gap-2">
            {sizes.map((s, k) => (
              <button key={s.l} type="button" role="radio" aria-checked={i === k} onClick={() => setI(k)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${i === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{s.l}</button>
            ))}
          </div>
          <p key={i} role="status" className="mt-2 text-sm text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{sizes[i].t}</p>
        </div>
      </div>
    </section>
  );
}
