"use client";

import * as React from "react";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."], ["Cara", "Works as promised."], ["Dev", "Good docs."], ["Eli", "Easy to restyle."]];

export default function TestimonialsLoadMore() {
  const [n, setN] = React.useState(2);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.slice(0, n).map(([a, q], i) => (
            <li key={a} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none" style={{ animationDelay: `${(i >= 2 ? i - 2 : 0) * 40}ms` }}>
              <p className="text-sm break-words">{q}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{a}</p>
            </li>
          ))}
        </ul>
        {n < items.length ? (
          <button type="button" onClick={() => setN((x) => Math.min(x + 2, items.length))} className="mt-3 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Load more</button>
        ) : (
          <p className="mt-3 text-xs text-muted-foreground break-words">That is all of them.</p>
        )}
      </div>
    </section>
  );
}
