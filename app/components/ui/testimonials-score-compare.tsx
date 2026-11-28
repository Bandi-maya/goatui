"use client";

import * as React from "react";

const rows = [
  { label: "Us", v: 4.8 },
  { label: "Average", v: 3.9 },
];

export default function TestimonialsScoreCompare() {
  const [show, setShow] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ul className="space-y-2">
            {rows.map((r) => (
              <li key={r.label}>
                <div className="flex justify-between gap-2 text-xs"><span>{r.label}</span><span className="whitespace-nowrap">{r.v}</span></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full origin-left rounded-full bg-primary transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `scaleX(${show ? r.v / 5 : 0})` }} />
                </div>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setShow(!show)} className="mt-3 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{show ? "Reset" : "Compare"}</button>
        </div>
      </div>
    </section>
  );
}
