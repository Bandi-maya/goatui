"use client";

import { useRef, useState } from "react";

export default function PricingCardNumberGroups() {
  const [g, setG] = useState(["", "", "", ""]);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const first = g[0];
  const brand = first.startsWith("4") ? "Visa" : /^5[1-5]/.test(first) ? "Mastercard" : "";
  const change = (i: number, raw: string) => {
    const v = raw.replace(/\D/g, "").slice(0, 4);
    setG(g.map((x, j) => (j === i ? v : x)));
    if (v.length === 4 && i < 3) refs.current[i + 1]?.focus();
  };
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Card number</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Card number in four groups">
            {g.map((v, i) => (
              <input
                key={i}
                ref={(el) => { refs.current[i] = el; }}
                aria-label={`Digits ${i * 4 + 1} to ${i * 4 + 4}`}
                inputMode="numeric"
                autoComplete="off"
                placeholder="0000"
                value={v}
                onChange={(e) => change(i, e.target.value)}
                className="w-14 rounded-md border border-border bg-background px-1.5 py-1.5 text-center text-xs tabular-nums @xl:w-16 @xl:text-sm"
              />
            ))}
          </div>
          <p className="mt-2 h-4 text-xs text-muted-foreground" aria-live="polite">{brand}</p>
        </div>
      </div>
    </section>
  );
}
