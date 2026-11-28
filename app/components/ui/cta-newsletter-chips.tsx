"use client";

import * as React from "react";

const topics = ["Design", "Code", "Product"];

export default function CtaNewsletterChips() {
  const [sel, setSel] = React.useState<string[]>(["Code"]);
  const toggle = (t: string) => setSel((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">Pick your topics</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {topics.map((t) => (
              <button key={t} type="button" aria-pressed={sel.includes(t)} onClick={() => toggle(t)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${sel.includes(t) ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{t}</button>
            ))}
          </div>
          <button type="button" className="mt-3 min-h-9 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Subscribe</button>
        </div>
      </div>
    </section>
  );
}
