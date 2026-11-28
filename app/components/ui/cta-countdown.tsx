"use client";

import * as React from "react";

function parts(s: number) {
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return [["Days", d], ["Hours", h], ["Min", m], ["Sec", x]] as const;
}

export default function CtaCountdown() {
  const [left, setLeft] = React.useState(3 * 86400 + 4 * 3600 + 25 * 60);
  React.useEffect(() => {
    const t = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 text-center @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Launch offer ends soon</h2>
        <div className="mt-4 grid grid-cols-4 gap-1 @xl:gap-2" role="timer" aria-live="off">
          {parts(left).map(([l, v]) => (
            <div key={l} className="min-w-0 rounded-md border border-border bg-card px-0.5 py-2.5">
              <div className="text-xl font-semibold tabular-nums @xl:text-2xl">{String(v).padStart(2, "0")}</div>
              <div className="text-[10px] text-muted-foreground @xl:text-[11px]">{l}</div>
            </div>
          ))}
        </div>
        <button type="button" className="mt-5 min-h-11 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Claim offer</button>
      </div>
    </section>
  );
}
