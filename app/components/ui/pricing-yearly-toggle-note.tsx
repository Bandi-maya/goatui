"use client";

import * as React from "react";

const plans = [
  { name: "Solo", month: 9, note: "One project" },
  { name: "Team", month: 24, note: "Ten projects" },
];

export default function PricingYearlyToggleNote() {
  const [yearly, setYearly] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold @xl:text-lg">Choose a plan</h2>
          <div role="group" aria-label="Billing period" className="flex rounded-lg border border-border bg-card p-0.5 text-xs">
            {[false, true].map((y) => (
              <button key={String(y)} type="button" aria-pressed={yearly === y} onClick={() => setYearly(y)}
                className={`min-h-8 rounded-md px-3 transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${yearly === y ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                {y ? "Yearly" : "Monthly"}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground break-words">{yearly ? "Yearly billing saves two months." : "Switch to yearly and save two months."}</p>
        <div className="mt-4 grid grid-cols-1 gap-3 @xl:grid-cols-2">
          {plans.map((p) => (
            <div key={p.name} className="rounded-md border border-border bg-card p-4">
              <p className="text-sm font-medium">{p.name}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">${yearly ? p.month * 10 : p.month}<span className="text-xs font-normal text-muted-foreground">/{yearly ? "year" : "month"}</span></p>
              <p className="mt-1 text-sm text-muted-foreground break-words">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
