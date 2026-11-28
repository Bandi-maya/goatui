"use client";

import { useState } from "react";

const para = "Billing runs on the first of each month. Invoices are emailed to the billing contact and stay in your account for two years. Changing plans mid-cycle prorates the difference. Seats added later are charged for the days left. Seats removed take effect at renewal.";

export default function FaqAnswerScrollProgress() {
  const [p, setP] = useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium">How does billing work?</p>
          <div role="progressbar" aria-label="Read progress" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} className="mt-2 h-1 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-[width] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: `${p}%` }} />
          </div>
          <div tabIndex={0} aria-label="Answer text" onScroll={(e) => { const t = e.currentTarget; const m = t.scrollHeight - t.clientHeight; setP(m > 0 ? Math.round((t.scrollTop / m) * 100) : 100); }} className="mt-2 h-24 overflow-y-auto pr-1 text-sm text-muted-foreground break-words">{para}</div>
          <p className="mt-1.5 text-xs tabular-nums text-muted-foreground">{p === 100 ? "Done reading" : `${p}% read`}</p>
        </div>
      </div>
    </section>
  );
}
