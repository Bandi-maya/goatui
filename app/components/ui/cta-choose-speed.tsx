"use client";

import { useState } from "react";

const S = [["Standard", "5 days", 0], ["Express", "2 days", 9], ["Next day", "1 day", 19]] as const;

export default function CtaChooseSpeed() {
  const [i, setI] = useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Setup speed</p>
          <ul className="mt-2 space-y-1.5" role="radiogroup" aria-label="Setup speed">
            {S.map(([k, t, p], n) => (
              <li key={k}>
                <button type="button" role="radio" aria-checked={i === n} onClick={() => setI(n)} className={`w-full rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === n ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                  <span className="block font-medium">{k}</span>
                  <span className="block opacity-80 tabular-nums">{t}, {p === 0 ? "free" : `+$${p}`}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm" aria-live="polite">Total <span className="whitespace-nowrap font-semibold tabular-nums">${49 + S[i][2]}</span></p>
          <button type="button" className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Book setup</button>
        </div>
      </div>
    </section>
  );
}
