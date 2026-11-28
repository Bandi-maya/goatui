"use client";

import * as React from "react";

const themes = [
  ["Speed", 82],
  ["Support", 64],
  ["Price", 41],
];

export default function TestimonialsThemeBars() {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const t = window.setTimeout(() => setOn(true), 150);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">What customers mention</p>
          <ul className="mt-2 space-y-2">
            {themes.map(([n, v]) => (
              <li key={n}>
                <div className="flex justify-between gap-2 text-xs"><span>{n}</span><span className="whitespace-nowrap">{v}%</span></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full origin-left rounded-full bg-primary transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `scaleX(${on ? Number(v) / 100 : 0})` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
