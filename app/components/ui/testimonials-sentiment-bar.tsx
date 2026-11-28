"use client";

import * as React from "react";

const parts = [["Positive", 82], ["Neutral", 13], ["Negative", 5]] as const;

export default function TestimonialsSentimentBar() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">How reviewers feel</p>
          <ul className="mt-2 space-y-2">
            {parts.map(([l, v]) => (
              <li key={l}>
                <div className="flex flex-wrap justify-between gap-x-2 text-xs"><span>{l}</span><span className="whitespace-nowrap tabular-nums">{v}%</span></div>
                <div className="mt-1 h-2 rounded-sm bg-muted"><div className="h-full rounded-sm bg-primary transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: on ? `${v}%` : "0%" }} /></div>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setOn((v) => !v)} className="mt-3 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{on ? "Reset" : "Show"}</button>
        </div>
      </div>
    </section>
  );
}
