"use client";

import * as React from "react";

export default function CtaStickyBottomBar() {
  const [hidden, setHidden] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-lg px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="relative min-h-44 rounded-md border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground break-words">Page content scrolls here. The bar stays pinned to the bottom of this panel.</p>
          {!hidden && (
            <div className="sticky bottom-0 mt-3 flex flex-wrap items-center gap-2 rounded-md border border-border bg-background p-2 shadow-sm">
              <p className="w-full text-xs font-medium break-words @xl:w-auto @xl:flex-1">Ready to start?</p>
              <button type="button" className="min-h-9 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.96]">Get started</button>
              <button type="button" aria-label="Dismiss bar" onClick={() => setHidden(true)} className="grid size-9 place-items-center rounded-lg text-sm text-muted-foreground transition-transform duration-150 hover:bg-secondary active:scale-[0.92]">x</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
