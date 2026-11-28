"use client";

import * as React from "react";

const recs = { solo: ["Starter", "$9 per month"], team: ["Team", "$29 per month"], org: ["Scale", "$79 per month"] } as const;

export default function PricingPlanRecommend() {
  const [k, setK] = React.useState<keyof typeof recs>("team");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Who is it for?</p>
          <div role="radiogroup" aria-label="Audience" className="mt-2 flex flex-wrap gap-2">
            {([["solo", "Just me"], ["team", "A team"], ["org", "A company"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={k === v} onClick={() => setK(v)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${k === v ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
            ))}
          </div>
          <p role="status" className="mt-3 text-sm break-words">We suggest <span className="font-semibold">{recs[k][0]}</span>, {recs[k][1]}.</p>
        </div>
      </div>
    </section>
  );
}
