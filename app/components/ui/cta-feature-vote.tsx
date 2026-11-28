"use client";

import * as React from "react";

export default function CtaFeatureVote() {
  const [v, setV] = React.useState(42);
  const [voted, setVoted] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Dark mode for the dashboard</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button type="button" aria-pressed={voted} onClick={() => { setV(voted ? v - 1 : v + 1); setVoted(!voted); }} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${voted ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{voted ? "Voted" : "Vote"}</button>
            <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{v} votes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
