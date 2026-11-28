"use client";

import { useState } from "react";

const OPTS: Record<string, string[]> = {
  Plan: ["Free", "Pro", "Team"],
  Billing: ["Monthly", "Yearly"],
};

export default function CtaReviewAnswers() {
  const [v, setV] = useState<Record<string, string>>({ Plan: "Pro", Billing: "Monthly" });
  const [edit, setEdit] = useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Review your answers</p>
          <ul className="mt-2 divide-y divide-border">
            {Object.keys(OPTS).map((k) => (
              <li key={k} className="py-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="flex items-baseline gap-2">
                    <span>{v[k]}</span>
                    <button type="button" aria-expanded={edit === k} onClick={() => setEdit(edit === k ? null : k)} className="text-xs underline underline-offset-2 active:opacity-70">Edit</button>
                  </span>
                </div>
                {edit === k && (
                  <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label={k}>
                    {OPTS[k].map((o) => (
                      <button
                        key={o}
                        type="button"
                        role="radio"
                        aria-checked={v[k] === o}
                        onClick={() => { setV({ ...v, [k]: o }); setEdit(null); }}
                        className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${v[k] === o ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <button type="button" className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Confirm</button>
        </div>
      </div>
    </section>
  );
}
