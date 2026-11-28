"use client";

import * as React from "react";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."], ["Cara", "Works as promised."]];
const orders = [[0, 1, 2], [2, 0, 1], [1, 2, 0], [2, 1, 0]];

export default function TestimonialsShuffleOrder() {
  const [k, setK] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <button type="button" onClick={() => setK((x) => (x + 1) % orders.length)} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Shuffle</button>
        <ul className="mt-3 space-y-2">
          {orders[k].map((i) => (
            <li key={items[i][0] + k} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none">
              <p className="text-sm break-words">{items[i][1]}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{items[i][0]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
