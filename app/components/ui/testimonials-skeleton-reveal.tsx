"use client";

import * as React from "react";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."]];

export default function TestimonialsSkeletonReveal() {
  const [s, setS] = React.useState<"idle" | "loading" | "ready">("idle");
  const load = () => {
    setS("loading");
    window.setTimeout(() => setS("ready"), 1200);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <button type="button" onClick={load} disabled={s !== "idle"} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-sm transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-50 disabled:active:scale-100 motion-reduce:transition-none">Load reviews</button>
        <ul className="mt-3 space-y-2" aria-busy={s === "loading"}>
          {s === "loading" && [0, 1].map((i) => (
            <li key={i} aria-hidden className="rounded-md border border-border bg-card p-3">
              <div className="h-3 w-4/5 animate-pulse rounded-sm bg-muted motion-reduce:animate-none" />
              <div className="mt-2 h-2.5 w-1/3 animate-pulse rounded-sm bg-muted motion-reduce:animate-none" />
            </li>
          ))}
          {s === "ready" && items.map(([n, q]) => (
            <li key={n} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-300 motion-reduce:animate-none">
              <p className="text-sm break-words">{q}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
