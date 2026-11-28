"use client";

import { useState } from "react";

const A = {
  Teams: [
    ["Billing", "One invoice for the whole team."],
    ["Access", "Admins manage roles."],
  ],
  Solo: [
    ["Billing", "Pay by card each month."],
    ["Access", "Your own login only."],
  ],
} as const;

export default function FaqAudienceToggle() {
  const [who, setWho] = useState<keyof typeof A>("Teams");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Audience">
          {(Object.keys(A) as (keyof typeof A)[]).map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={who === k}
              onClick={() => setWho(k)}
              className={`rounded-md border px-3 py-1.5 text-left text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${who === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {k}
            </button>
          ))}
        </div>
        <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {A[who].map(([q, a]) => (
            <li key={q} className="px-4 py-3">
              <p className="text-sm font-medium">{q}</p>
              <p className="mt-0.5 text-sm text-muted-foreground break-words">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
