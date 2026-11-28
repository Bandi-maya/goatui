"use client";

import * as React from "react";

export default function CtaBottomSheetHint() {
  const [open, setOpen] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="min-h-10 w-full text-left text-sm font-medium transition-transform duration-150 active:scale-[0.99]">
            Need help choosing?
          </button>
          <div className={`grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <p className="pt-1 text-sm text-muted-foreground break-words">Tell us what you are building and we will suggest a plan.</p>
              <button type="button" className="mt-3 min-h-10 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Talk to us</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
