"use client";

import { useEffect, useState } from "react";

const TEXT = "Yes. Cancel any time from billing and you keep access until the period ends.";

export default function FaqTypewriterAnswer() {
  const [open, setOpen] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!open) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setInterval(() => setN((v) => {
      const next = reduce ? TEXT.length : v + 2;
      if (next >= TEXT.length) clearInterval(t);
      return Math.min(next, TEXT.length);
    }), 30);
    return () => clearInterval(t);
  }, [open]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card">
          <button type="button" aria-expanded={open} onClick={() => { setOpen((o) => !o); setN(0); }} className="w-full px-4 py-3 text-left text-sm font-medium transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.99] motion-reduce:transition-none">Can I cancel any time?</button>
          {open && (
            <p className="px-4 pb-4 text-sm text-muted-foreground break-words" aria-label={TEXT}>
              <span aria-hidden="true">{TEXT.slice(0, n)}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
