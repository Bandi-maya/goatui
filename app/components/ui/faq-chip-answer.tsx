"use client";

import * as React from "react";

const qa = [
  ["Billing", "Invoices are sent on the first of each month."],
  ["Refunds", "Refunds are issued within 14 days of purchase."],
  ["Privacy", "Your data stays in your workspace and is never sold."],
];

export default function FaqChipAnswer() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" className="flex flex-wrap gap-2">
          {qa.map(([q], k) => (
            <button key={q} type="button" role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${i === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{q}</button>
          ))}
        </div>
        <p role="tabpanel" key={i} className="mt-3 rounded-md border border-border bg-card p-3 text-sm break-words animate-in fade-in duration-200 motion-reduce:animate-none">{qa[i][1]}</p>
      </div>
    </section>
  );
}
