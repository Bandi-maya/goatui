"use client";

import * as React from "react";

export default function CtaDismissToast() {
  const [on, setOn] = React.useState(true);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        {on ? (
          <div role="status" className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none @xl:p-4">
            <p className="text-sm break-words">New: export your pages as code.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Try it</a>
              <button type="button" onClick={() => setOn(false)} className="min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">Dismiss</button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setOn(true)} className="min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">Show again</button>
        )}
      </div>
    </section>
  );
}
