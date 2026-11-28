"use client";

import * as React from "react";

const seats = 8;
const per = 9;

export default function PricingPricePerUnit() {
  const [mode, setMode] = React.useState<"total" | "seat">("total");
  const opts = [["total", "Total"], ["seat", "Per seat"]] as const;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="group" aria-label="Price view" className="flex flex-wrap gap-2">
            {opts.map(([k, l]) => (
              <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${mode === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
            ))}
          </div>
          <p className="mt-3 text-2xl font-semibold whitespace-nowrap">${mode === "total" ? seats * per : per}</p>
          <p role="status" className="text-xs text-muted-foreground break-words">{mode === "total" ? `per month for ${seats} seats` : "per seat, per month"}</p>
        </div>
      </div>
    </section>
  );
}
