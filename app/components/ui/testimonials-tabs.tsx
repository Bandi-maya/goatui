"use client";

import * as React from "react";

const P = [
  ["Priya", "It paid for itself in the first sprint.", "Frontend lead"],
  ["Marcus", "I never override anything. That says it all.", "Indie developer"],
  ["Aiko", "Dark mode worked on the first try.", "Design engineer"],
];

export default function TestimonialsTabs() {
  const [i, setI] = React.useState(0);
  const [n, q, r] = P[i];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" aria-label="People" className="flex flex-wrap gap-1.5">
          {P.map(([name], k) => (
            <button key={name} role="tab" aria-selected={i === k} type="button" onClick={() => setI(k)} className={`min-h-10 rounded-full px-4 text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${i === k ? "bg-foreground text-background" : "bg-secondary text-muted-foreground"}`}>{name}</button>
          ))}
        </div>
        <figure key={i} className="mt-4 rounded-md border border-border bg-card p-4 [animation:gu-in_200ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none @xl:p-6">
          <blockquote className="text-base leading-snug @xl:text-xl">&ldquo;{q}&rdquo;</blockquote>
          <figcaption className="mt-3 text-sm"><span className="font-medium">{n}</span><span className="text-muted-foreground">, {r}</span></figcaption>
        </figure>
      </div>
      <style>{`@keyframes gu-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
