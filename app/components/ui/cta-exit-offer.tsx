"use client";

import * as React from "react";

export default function CtaExitOffer() {
  const [shown, setShown] = React.useState(true);
  if (!shown) return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6"><button type="button" onClick={() => setShown(true)} className="min-h-9 rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">Show offer</button></div>
    </section>
  );
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Before you go, take 10% off</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Claim offer</a>
            <button type="button" onClick={() => setShown(false)} className="min-h-9 whitespace-nowrap rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.97]">No thanks</button>
          </div>
        </div>
      </div>
    </section>
  );
}
