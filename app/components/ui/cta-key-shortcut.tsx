"use client";

import * as React from "react";

export default function CtaKeyShortcut() {
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && !e.metaKey && !e.ctrlKey && !(e.target instanceof HTMLInputElement)) setN((x) => x + 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <button type="button" onClick={() => setN((x) => x + 1)} className="inline-flex min-h-8 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
            Get started
            <kbd className="rounded-sm border border-primary-foreground/40 px-1 text-xs">K</kbd>
          </button>
          <p role="status" className="mt-2 text-xs text-muted-foreground break-words">{n ? `Started ${n} ${n === 1 ? "time" : "times"}.` : "Press K or click."}</p>
        </div>
      </div>
    </section>
  );
}
