"use client";

import { useState } from "react";

const AMOUNTS = [3, 5, 10];

export default function CtaTipAmount() {
  const [a, setA] = useState(5);
  const [sent, setSent] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          {sent ? (
            <p className="text-sm" aria-live="polite">Thanks for the ${a} tip.</p>
          ) : (
            <>
              <p className="text-sm font-medium">Leave a tip</p>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Amount">
                {AMOUNTS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    role="radio"
                    aria-checked={a === v}
                    onClick={() => setA(v)}
                    className={`rounded-md border px-3 py-1.5 text-left text-sm tabular-nums transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${a === v ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
                  >
                    ${v}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSent(true)}
                className="mt-3 rounded-md bg-primary px-3 py-1.5 text-left text-sm text-primary-foreground transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
              >
                Send ${a} tip
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
