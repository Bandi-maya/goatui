"use client";

import * as React from "react";

const slots = ["09:00", "11:30", "14:00", "16:30"];

export default function CtaCalendarBook() {
  const [s, setS] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">Book a 20 minute demo</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {slots.map((t) => (
              <button key={t} type="button" aria-pressed={s === t} onClick={() => setS(t)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm tabular-nums transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${s === t ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{t}</button>
            ))}
          </div>
          <button type="button" disabled={!s} className="mt-3 min-h-9 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-50">{s ? `Confirm ${s}` : "Pick a time"}</button>
        </div>
      </div>
    </section>
  );
}
