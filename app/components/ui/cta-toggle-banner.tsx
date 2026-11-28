"use client";

import * as React from "react";

export default function CtaToggleBanner() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-lg px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card p-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium break-words">Release notes by email</p>
            <p className="mt-0.5 text-xs text-muted-foreground break-words">{on ? "You are subscribed." : "One short note per release."}</p>
          </div>
          <button type="button" role="switch" aria-checked={on} aria-label="Release notes by email" onClick={() => setOn(!on)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 active:scale-[0.95] ${on ? "bg-primary" : "bg-secondary border border-border"}`}>
            <span className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-background shadow transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "translate-x-5" : ""}`} />
          </button>
        </div>
      </div>
    </section>
  );
}
