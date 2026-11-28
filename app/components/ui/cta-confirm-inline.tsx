"use client";

import * as React from "react";

export default function CtaConfirmInline() {
  const [s, setS] = React.useState<"idle" | "ask" | "done">("idle");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Pro plan</p>
          {s === "idle" && <button type="button" onClick={() => setS("ask")} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-sm transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Cancel plan</button>}
          {s === "ask" && (
            <div role="alertdialog" aria-label="Confirm cancel" className="mt-2 animate-in fade-in duration-200 motion-reduce:animate-none">
              <p className="text-xs text-muted-foreground break-words">Are you sure?</p>
              <div className="mt-1 flex flex-wrap gap-2">
                <button type="button" onClick={() => setS("done")} className="min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Yes</button>
                <button type="button" onClick={() => setS("idle")} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-sm transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">No</button>
              </div>
            </div>
          )}
          {s === "done" && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Plan cancelled.</p>}
        </div>
      </div>
    </section>
  );
}
