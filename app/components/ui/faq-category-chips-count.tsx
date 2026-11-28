"use client";

import * as React from "react";

const data: Record<string, string[]> = { Billing: ["Invoices", "Refunds"], Account: ["Password", "Email", "Delete"], Setup: ["Install"] };

export default function FaqCategoryChipsCount() {
  const [c, setC] = React.useState("Billing");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2">
          {Object.keys(data).map((k) => (
            <button key={k} type="button" aria-pressed={c === k} onClick={() => setC(k)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${c === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{k} <span className="text-xs tabular-nums">{data[k].length}</span></button>
          ))}
        </div>
        <ul className="mt-2 space-y-1.5">{data[c].map((q) => <li key={q} className="rounded-md border border-border bg-card px-3 py-2 text-xs break-words">{q}</li>)}</ul>
      </div>
    </section>
  );
}
