"use client";

import * as React from "react";

export default function CtaOpenNowBadge() {
  const [open, setOpen] = React.useState(true);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
            <span>Talk to sales</span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-border px-2 py-0.5 text-xs font-normal">
              <span aria-hidden className={`size-1.5 rounded-full ${open ? "bg-primary" : "bg-muted-foreground"}`} />
              {open ? "Online" : "Away"}
            </span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className="min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{open ? "Chat now" : "Leave a note"}</button>
          <button type="button" onClick={() => setOpen((v) => !v)} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Toggle status</button>
          </div>
        </div>
      </div>
    </section>
  );
}
