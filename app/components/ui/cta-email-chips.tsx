"use client";

import * as React from "react";

const topics = ["Updates", "Components", "Themes", "Tips"];

export default function CtaEmailChips() {
  const [picked, setPicked] = React.useState<string[]>(["Updates"]);
  const [done, setDone] = React.useState(false);
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-lg px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <h2 className="text-base font-semibold break-words">Pick what you want to hear about</h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {topics.map((t) => (
              <button key={t} type="button" aria-pressed={picked.includes(t)} onClick={() => toggle(t)}
                className={`min-h-8 rounded-full border px-3 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${picked.includes(t) ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{t}</button>
            ))}
          </div>
          {done ? (
            <p role="status" className="mt-3 text-sm break-words">Saved {picked.length} topic{picked.length === 1 ? "" : "s"}.</p>
          ) : (
            <button type="button" disabled={!picked.length} onClick={() => setDone(true)}
              className="mt-3 min-h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] disabled:opacity-50">Save choices</button>
          )}
        </div>
      </div>
    </section>
  );
}
