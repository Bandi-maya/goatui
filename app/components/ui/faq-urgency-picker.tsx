"use client";

import { useState } from "react";

const U = [["Low", "Email, reply within 2 days."], ["Normal", "Email or chat, reply within 1 day."], ["High", "Live chat now, reply within 15 minutes."]] as const;

export default function FaqUrgencyPicker() {
  const [i, setI] = useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">How urgent is your question?</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Urgency">
            {U.map(([k], n) => (
              <button key={k} type="button" role="radio" aria-checked={i === n} onClick={() => setI(n)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === n ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k}</button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground break-words" aria-live="polite">{U[i][1]}</p>
        </div>
      </div>
    </section>
  );
}
