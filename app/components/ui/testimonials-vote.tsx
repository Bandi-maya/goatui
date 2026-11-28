"use client";

import * as React from "react";

export default function TestimonialsVote() {
  const [v, setV] = React.useState<"up" | "down" | null>(null);
  const b = (on: boolean) => `min-h-9 rounded-lg border px-3 py-1.5 text-xs transition-[background-color,transform] duration-150 active:scale-[0.96] ${on ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <figure className="rounded-md border border-border bg-card p-4">
          <blockquote className="text-sm break-words">&ldquo;Clean defaults and no lock-in.&rdquo;</blockquote>
          <figcaption className="mt-2 text-xs text-muted-foreground">Sam Lee, Founder</figcaption>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Helpful?</span>
            <button type="button" aria-pressed={v === "up"} onClick={() => setV(v === "up" ? null : "up")} className={b(v === "up")}>Yes</button>
            <button type="button" aria-pressed={v === "down"} onClick={() => setV(v === "down" ? null : "down")} className={b(v === "down")}>No</button>
          </div>
        </figure>
      </div>
    </section>
  );
}
