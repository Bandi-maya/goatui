"use client";

import { useState } from "react";

const TOPICS: Record<string, string> = { billing: "Invoices are under Billing.", security: "Turn on two factor in Security.", exports: "Export from the Data tab." };
const FIX: Record<string, string> = { biling: "billing", bilin: "billing", securty: "security", secuirty: "security", expots: "exports", exprts: "exports" };

export default function FaqDidYouMean() {
  const [q, setQ] = useState("");
  const k = q.trim().toLowerCase();
  const hit = TOPICS[k];
  const fix = !hit && FIX[k];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <label htmlFor="dym" className="text-sm font-medium">Search help</label>
          <input id="dym" value={q} onChange={(e) => setQ(e.target.value.slice(0, 12))} placeholder="Try biling" className="mt-2 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm" />
          <div className="mt-2 min-h-5 text-sm" aria-live="polite">
            {fix ? (
              <p className="text-muted-foreground">Did you mean <button type="button" onClick={() => setQ(fix)} className="rounded-md py-1 text-foreground underline underline-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{fix}</button>?</p>
            ) : hit ? (
              <p className="text-muted-foreground break-words">{hit}</p>
            ) : k ? (
              <p className="text-muted-foreground">No match.</p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
