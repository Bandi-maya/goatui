"use client";

import * as React from "react";

export default function PricingSavings() {
  const [months, setMonths] = React.useState(12);
  const monthly = 24;
  const yearly = 19;
  const saved = months >= 12 ? (monthly - yearly) * 12 : 0;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-6">
          <div role="radiogroup" aria-label="Commitment" className="grid grid-cols-2 gap-1 rounded-md bg-secondary p-1 text-xs font-medium @xl:text-sm">
            {[[1, "Monthly"], [12, "Yearly"]].map(([m, l]) => (
              <button key={l} role="radio" aria-checked={months === m} type="button" onClick={() => setMonths(m as number)} className={`min-h-10 rounded-lg transition-[background-color,transform] duration-150 active:scale-[0.97] ${months === m ? "bg-card shadow-sm" : "text-muted-foreground"}`}>{l}</button>
            ))}
          </div>
          <p className="mt-5 text-4xl font-semibold tabular-nums tracking-tight">${months >= 12 ? yearly : monthly}<span className="ml-1 text-sm font-normal text-muted-foreground">/ month</span></p>
          <p className="mt-2 min-h-5 text-sm text-muted-foreground" role="status">{saved ? `You save $${saved} a year.` : "Switch to yearly and save about 20%."}</p>
        </div>
      </div>
    </section>
  );
}
