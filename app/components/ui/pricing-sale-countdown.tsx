"use client";

import * as React from "react";

const start = 90;

export default function PricingSaleCountdown() {
  const [left, setLeft] = React.useState(start);
  React.useEffect(() => {
    if (left <= 0) return;
    const t = window.setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left]);
  const m = Math.floor(left / 60);
  const s = String(left % 60).padStart(2, "0");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-xs text-muted-foreground">{left > 0 ? "Sale ends in" : "Sale ended"}</p>
          <p role="timer" className="text-2xl font-semibold tabular-nums whitespace-nowrap">{m}:{s}</p>
          <p className="mt-1 text-sm break-words"><span className={left > 0 ? "" : "line-through text-muted-foreground"}>$16</span>{left > 0 ? "" : " $20"} per month</p>
          <button type="button" onClick={() => setLeft(start)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">Restart</button>
        </div>
      </div>
    </section>
  );
}
