"use client";

import * as React from "react";

const all = [
  ["Priya", 5, "Live in a day."],
  ["Tom", 4, "Solid, with small gaps."],
  ["Ana", 5, "Cut our costs."],
  ["Lee", 3, "Fine for small teams."],
];

export default function TestimonialsMinScoreSlider() {
  const [min, setMin] = React.useState(4);
  const shown = all.filter((r) => Number(r[1]) >= min);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="min-score" className="block text-xs text-muted-foreground">Minimum score: {min}</label>
          <input id="min-score" type="range" min={1} max={5} value={min} onChange={(e) => setMin(Number(e.target.value))} className="mt-1 w-full accent-primary" />
          <ul className="mt-2 space-y-1">
            {shown.map((r) => <li key={String(r[0])} className="text-xs break-words"><span className="font-medium">{r[0]}</span> <span className="text-muted-foreground">{r[2]}</span></li>)}
          </ul>
          <p role="status" className="mt-2 text-xs text-muted-foreground">{shown.length} shown</p>
        </div>
      </div>
    </section>
  );
}
