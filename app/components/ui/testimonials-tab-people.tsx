"use client";

import * as React from "react";

const people = [
  ["Ana", "Ana Ruiz, Designer", "I copy a section and it already matches my theme."],
  ["Ken", "Ken Ito, Founder", "Our landing page was done in one afternoon."],
  ["Lee", "Lee Park, Developer", "Clean code I can read and change without a fight."],
];

export default function TestimonialsTabPeople() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" className="flex flex-wrap gap-2">
          {people.map(([n], k) => (
            <button key={n} type="button" role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${i === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n}</button>
          ))}
        </div>
        <figure key={i} className="mt-3 rounded-md border border-border bg-card p-4 animate-in fade-in duration-200 motion-reduce:animate-none">
          <blockquote className="text-sm break-words">{people[i][2]}</blockquote>
          <figcaption className="mt-2 text-xs text-muted-foreground break-words">{people[i][1]}</figcaption>
        </figure>
      </div>
    </section>
  );
}
