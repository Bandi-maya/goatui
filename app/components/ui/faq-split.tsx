"use client";

import * as React from "react";

const GROUPS: Record<string, { q: string; a: string }[]> = {
  General: [
    { q: "What is GOAT UI?", a: "A library of components you copy and paste. No install, no lock-in." },
    { q: "Is it free?", a: "Yes, all of it." },
  ],
  Billing: [
    { q: "Can I change plans later?", a: "Yes. Upgrades apply right away and downgrades at the end of the period." },
    { q: "Do you offer refunds?", a: "Within 14 days of a purchase, no questions asked." },
  ],
  Support: [
    { q: "How fast do you reply?", a: "Usually within one working day. Team plans get priority." },
    { q: "Is there a community?", a: "Yes. Ask questions and share what you build in our discussion forum." },
  ],
};

export default function FaqSplit() {
  const keys = Object.keys(GROUPS);
  const [k, setK] = React.useState(keys[0]);

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 px-3 py-6 @xl:px-6 @xl:py-10 @3xl:grid-cols-[14rem_1fr] @3xl:gap-10">
        <div className="min-w-0">
          <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Frequently asked</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">Can&apos;t find it? Write to us.</p>
          <div role="tablist" aria-orientation="vertical" className="mt-4 flex flex-wrap gap-1 @3xl:flex-col">
            {keys.map((g) => (
              <button
                key={g}
                role="tab"
                aria-selected={k === g}
                onClick={() => setK(g)}
                className={`min-h-10 shrink-0 rounded-lg px-3 text-left text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${k === g ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <dl key={k} className="min-w-0 space-y-5 [animation:gu-fade_200ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">
          {GROUPS[k].map((f) => (
            <div key={f.q}>
              <dt className="break-words text-sm font-medium @xl:text-base">{f.q}</dt>
              <dd className="mt-1 break-words text-sm leading-relaxed text-muted-foreground @xl:text-base">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
      <style>{`@keyframes gu-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
