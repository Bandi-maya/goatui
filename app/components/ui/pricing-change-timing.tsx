"use client";

import * as React from "react";

const opts = [
  ["now", "Change now", "You pay the prorated $8 today."],
  ["renewal", "At renewal", "No charge until Dec 12."],
];

export default function PricingChangeTiming() {
  const [k, setK] = React.useState("now");
  const cur = opts.find((o) => o[0] === k) ?? opts[0];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Upgrade to Pro</p>
          <div role="radiogroup" aria-label="When" className="mt-2 flex flex-wrap gap-2">
            {opts.map((o) => (
              <button key={o[0]} type="button" role="radio" aria-checked={k === o[0]} onClick={() => setK(o[0])} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${k === o[0] ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{o[1]}</button>
            ))}
          </div>
          <p key={k} role="status" className="mt-2 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{cur[2]}</p>
        </div>
      </div>
    </section>
  );
}
