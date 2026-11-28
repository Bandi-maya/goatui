"use client";

import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export default function CtaDigestDays() {
  const [on, setOn] = useState<string[]>(["Mon"]);
  const toggle = (d: string) => setOn(on.includes(d) ? on.filter((x) => x !== d) : [...on, d]);
  const sel = DAYS.filter((d) => on.includes(d));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Send my digest on</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Days">
            {DAYS.map((d) => (
              <button key={d} type="button" aria-pressed={on.includes(d)} onClick={() => toggle(d)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${on.includes(d) ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{d}</button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground break-words" aria-live="polite">{sel.length ? `We will email you on ${sel.join(", ")}.` : "Pick at least one day."}</p>
          <button type="button" disabled={!sel.length} className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-50 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Save</button>
        </div>
      </div>
    </section>
  );
}
