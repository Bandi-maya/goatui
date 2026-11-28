"use client";

import { useState } from "react";

const SIZES = ["1 to 5", "6 to 20", "21 or more"];

export default function CtaTeamSizePick() {
  const [s, setS] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {done ? (
            <p className="text-sm break-words" aria-live="polite">Great. We set up a workspace for {s} people.</p>
          ) : (
            <>
              <p className="text-sm font-medium">How big is your team?</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Team size">
                {SIZES.map((k) => (
                  <button key={k} type="button" role="radio" aria-checked={s === k} onClick={() => setS(k)} className={`whitespace-nowrap rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${s === k ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k}</button>
                ))}
              </div>
              <button type="button" disabled={!s} onClick={() => setDone(true)} className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-50 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Continue</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
