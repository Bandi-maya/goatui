"use client";

import * as React from "react";

export default function CtaCountdownLabel() {
  const [s, setS] = React.useState(90);
  React.useEffect(() => {
    const t = setInterval(() => setS((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">Launch offer ends soon</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums" aria-live="off">{mm}:{ss}</p>
          <button type="button" disabled={s === 0} className="mt-3 min-h-10 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 active:scale-[0.97] disabled:opacity-50">{s === 0 ? "Offer ended" : "Claim offer"}</button>
        </div>
      </div>
    </section>
  );
}
