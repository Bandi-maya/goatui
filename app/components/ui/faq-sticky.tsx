"use client";

import * as React from "react";

const TOPICS = [
  ["Setup", "Nothing to install. Copy a component and paste it."],
  ["Theming", "Edit the theme variables once and everything follows."],
  ["Support", "Write to us and a person replies within a working day."],
];

export default function FaqSticky() {
  const [active, setActive] = React.useState("Setup");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Help topics</h2>
        <div className="mt-4 grid gap-3 @xl:mt-6 @3xl:grid-cols-[12rem_1fr]">
          <nav aria-label="Topics" className="flex flex-wrap gap-2 @3xl:flex-col @3xl:gap-1">
            {TOPICS.map(([t]) => (
              <button key={t} type="button" aria-current={active === t} onClick={() => setActive(t)} className={`min-h-10 rounded-lg px-3 text-left text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${active === t ? "bg-secondary" : "text-muted-foreground hover:text-foreground"}`}>{t}</button>
            ))}
          </nav>
          <div className="rounded-md border border-border bg-card p-4">
            <h3 className="text-sm font-medium">{active}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{TOPICS.find(([t]) => t === active)?.[1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
