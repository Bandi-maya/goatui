"use client";

import * as React from "react";

const LEN = 4;

export default function CtaOtpInput() {
  const [d, setD] = React.useState<string[]>(Array(LEN).fill(""));
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const set = (i: number, v: string) => {
    const c = v.replace(/\D/g, "").slice(-1);
    setD((p) => p.map((x, j) => (j === i ? c : x)));
    if (c && i < LEN - 1) refs.current[i + 1]?.focus();
  };
  const full = d.every(Boolean);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Enter your code</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {d.map((v, i) => (
              <input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" aria-label={`Digit ${i + 1}`} value={v} onChange={(e) => set(i, e.target.value)} onKeyDown={(e) => { if (e.key === "Backspace" && !d[i] && i > 0) refs.current[i - 1]?.focus(); }} className="size-7 @xl:size-8 rounded-md border border-border bg-background text-center text-sm tabular-nums outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none" />
            ))}
          </div>
          <p role="status" className="mt-2 text-xs text-muted-foreground break-words">{full ? "Code complete." : "Digits only."}</p>
        </div>
      </div>
    </section>
  );
}
