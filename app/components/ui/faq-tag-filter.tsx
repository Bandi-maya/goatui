"use client";

import * as React from "react";

const qs = [["Billing", "How are invoices sent?"], ["Billing", "Can I get a refund?"], ["Account", "How do I reset my password?"], ["Account", "Can I delete my account?"]];

export default function FaqTagFilter() {
  const [tag, setTag] = React.useState("All");
  const shown = qs.filter(([t]) => tag === "All" || t === tag);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2">
          {["All", "Billing", "Account"].map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${tag === t ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{t}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-1.5">
          {shown.map(([, q]) => <li key={q} className="rounded-md border border-border bg-card px-3 py-2 text-xs break-words">{q}</li>)}
        </ul>
      </div>
    </section>
  );
}
