"use client";

import * as React from "react";

const items = [
  { t: "Account", q: "How do I delete my account?", a: "Open settings and choose delete account." },
  { t: "Billing", q: "Where do I find receipts?", a: "Receipts are emailed after every payment." },
  { t: "Account", q: "Can I change my username?", a: "Yes, once every thirty days." },
];

export default function FaqLabelFilter() {
  const [t, setT] = React.useState("All");
  const list = items.filter((x) => t === "All" || x.t === t);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" aria-label="Topic" className="flex flex-wrap gap-1.5">
          {["All", "Account", "Billing"].map((k) => (
            <button key={k} role="tab" aria-selected={t === k} onClick={() => setT(k)} className={`min-h-8 rounded-full border px-3 py-1 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${t === k ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{k}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-2">
          {list.map((x) => (
            <li key={x.q} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm font-medium break-words">{x.q}</p>
              <p className="mt-1 text-sm text-muted-foreground break-words">{x.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
