"use client";

import { useState } from "react";

export default function CtaNpsScale() {
  const [v, setV] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {sent ? (
            <p className="text-sm" aria-live="polite">Thanks. You gave us {v} out of 10.</p>
          ) : (
            <>
              <p className="text-sm font-medium">How likely are you to recommend us?</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Score from 0 to 10">
                {Array.from({ length: 11 }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="radio"
                    aria-checked={v === i}
                    onClick={() => setV(i)}
                    className={`size-6 rounded-md border text-xs tabular-nums transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none @xl:size-8 ${v === i ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                  >
                    {i}
                  </button>
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-muted-foreground"><span>Unlikely</span><span>Likely</span></div>
              <button
                type="button"
                disabled={v === null}
                onClick={() => setSent(true)}
                className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
              >
                Send
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
