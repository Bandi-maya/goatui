"use client";

import * as React from "react";

export default function CtaUndoSubscribe() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Weekly digest</p>
          {on ? (
            <div role="status" className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground break-words">You are subscribed.</span>
              <button type="button" onClick={() => setOn(false)} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Undo</button>
            </div>
          ) : (
            <button type="button" onClick={() => setOn(true)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Subscribe</button>
          )}
        </div>
      </div>
    </section>
  );
}
