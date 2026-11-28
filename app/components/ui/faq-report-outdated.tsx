"use client";

import { useState } from "react";

const R = ["Wrong info", "Out of date", "Unclear"];

export default function FaqReportOutdated() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card px-4 py-3">
          <p className="text-sm font-medium break-words">How do I export data?</p>
          <p className="mt-0.5 text-sm text-muted-foreground break-words">Open Settings, then Export.</p>
          <div className="mt-2" aria-live="polite">
            {done ? (
              <p className="text-xs text-muted-foreground">Thanks. Reported as: {done}.</p>
            ) : (
              <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-md border border-border px-2.5 py-1.5 text-left text-xs transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">
                Report a problem
              </button>
            )}
            {open && !done && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {R.map((r) => (
                  <button key={r} type="button" onClick={() => setDone(r.toLowerCase())} className="rounded-md border border-border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-muted active:scale-[0.97] motion-reduce:transition-none">
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
