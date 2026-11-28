"use client";

import { useState } from "react";

const SVC = ["App", "API", "Billing"];

export default function FaqSystemStatus() {
  const [checking, setChecking] = useState(false);
  const [n, setN] = useState(0);
  const check = () => {
    setChecking(true);
    setTimeout(() => { setChecking(false); setN((v) => v + 1); }, 900);
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5" aria-busy={checking}>
          <p className="text-sm font-medium">System status</p>
          <ul className="mt-2 divide-y divide-border text-sm">
            {SVC.map((s) => (
              <li key={s} className="flex flex-wrap items-center justify-between gap-x-3 py-2">
                <span>{s}</span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className={`size-2 rounded-full ${checking ? "bg-muted-foreground" : "bg-primary"}`} aria-hidden />
                  {checking ? "Checking" : "Operational"}
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            disabled={checking}
            onClick={check}
            className="mt-2 rounded-md border border-border px-3 py-1.5 text-left text-xs transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            Recheck
          </button>
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">{n > 0 && !checking ? `Checked ${n} time${n > 1 ? "s" : ""}` : ""}</p>
        </div>
      </div>
    </section>
  );
}
