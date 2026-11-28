"use client";

import * as React from "react";

export default function CtaSaveForLater() {
  const [saved, setSaved] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">Not ready to decide?</p>
          <p className="mt-0.5 text-xs text-muted-foreground break-words">Save this plan and come back any time.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" aria-pressed={saved} onClick={() => setSaved(!saved)} className={`min-h-10 rounded-lg border px-4 py-2 text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${saved ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{saved ? "Saved" : "Save plan"}</button>
            <button type="button" className="min-h-10 rounded-lg px-4 py-2 text-sm text-muted-foreground transition-[background-color,transform] duration-150 hover:bg-secondary active:scale-[0.97]">Compare plans</button>
          </div>
        </div>
      </div>
    </section>
  );
}
