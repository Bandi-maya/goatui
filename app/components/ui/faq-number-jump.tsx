"use client";

import { useState } from "react";

const QA = [
  ["Can I cancel anytime?", "Yes. Cancel from Settings and keep access until the period ends."],
  ["Is there a free plan?", "Yes. It has no time limit."],
  ["Do you offer refunds?", "Within 14 days of any charge."],
  ["Can I change plans?", "Any time. We prorate the difference."],
];

export default function FaqNumberJump() {
  const [n, setN] = useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Question number">
          {QA.map((_, i) => (
            <button key={i} type="button" role="tab" aria-selected={n === i} onClick={() => setN(i)} className={`size-6 rounded-md border text-xs tabular-nums transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none @xl:size-8 ${n === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{i + 1}</button>
          ))}
        </div>
        <div role="tabpanel" className="mt-3 rounded-md border border-border bg-card p-4" aria-live="polite">
          <p className="text-sm font-medium break-words">{QA[n][0]}</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">{QA[n][1]}</p>
        </div>
      </div>
    </section>
  );
}
