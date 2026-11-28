"use client";

import { useState } from "react";

const QS = [
  ["How do I sign up?", "Use the Start button."],
  ["Is there a free plan?", "Yes, with limits."],
  ["Can I invite my team?", "Yes, by email."],
  ["How do I export data?", "Settings, then Export."],
  ["Where are my invoices?", "In the billing page."],
  ["How do I contact support?", "Use the help menu."],
];

export default function FaqShowMoreQuestions() {
  const [all, setAll] = useState(false);
  const shown = all ? QS : QS.slice(0, 3);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {shown.map(([q, a]) => (
            <li key={q} className="px-4 py-3">
              <p className="text-sm font-medium break-words">{q}</p>
              <p className="mt-0.5 text-sm text-muted-foreground break-words">{a}</p>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll(!all)}
          className="mt-3 rounded-md border border-border px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
        >
          {all ? "Show fewer" : `Show ${QS.length - 3} more`}
        </button>
      </div>
    </section>
  );
}
