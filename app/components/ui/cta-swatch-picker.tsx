"use client";

import * as React from "react";

const sw = [
  { n: "Blue", c: "bg-primary" },
  { n: "Gray", c: "bg-muted-foreground" },
  { n: "Red", c: "bg-destructive" },
];

export default function CtaSwatchPicker() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Accent colour</p>
          <div role="radiogroup" aria-label="Accent colour" className="mt-2 flex gap-2">
            {sw.map((s, k) => (
              <button key={s.n} type="button" role="radio" aria-checked={i === k} aria-label={s.n} onClick={() => setI(k)} className={`grid size-8 place-items-center rounded-full border transition-[transform,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.92] motion-reduce:transition-none ${i === k ? "border-foreground" : "border-border"}`}>
                <span className={`size-5 rounded-full ${s.c}`} />
              </button>
            ))}
          </div>
          <p role="status" className="mt-2 text-xs text-muted-foreground">Selected: {sw[i].n}</p>
        </div>
      </div>
    </section>
  );
}
