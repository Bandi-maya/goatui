"use client";

import * as React from "react";

export default function CtaRedirectCountdown() {
  const [n, setN] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (n === null || n <= 0) return;
    const id = window.setTimeout(() => setN((x) => (x === null ? x : x - 1)), 1000);
    return () => window.clearTimeout(id);
  }, [n]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Payment received</p>
          {n === null ? (
            <button type="button" onClick={() => setN(3)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Continue</button>
          ) : (
            <div role="status" className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground break-words">{n > 0 ? `Redirecting in ${n}` : "Redirected to your dashboard."}</span>
              {n > 0 && <button type="button" onClick={() => setN(null)} className="min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Cancel</button>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
