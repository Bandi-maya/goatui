"use client";

import { useState } from "react";

export default function FaqUnitSwitch() {
  const [gb, setGb] = useState(true);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">How much storage do I get?</p>
          <p className="mt-1 text-sm text-muted-foreground break-words" aria-live="polite">Each project includes <span className="whitespace-nowrap font-medium text-foreground tabular-nums">{gb ? "5 GB" : "5,000 MB"}</span> of files.</p>
          <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Unit">
            {[["GB", true], ["MB", false]].map(([l, v]) => (
              <button key={String(l)} type="button" role="radio" aria-checked={gb === v} onClick={() => setGb(v as boolean)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${gb === v ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{l as string}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
