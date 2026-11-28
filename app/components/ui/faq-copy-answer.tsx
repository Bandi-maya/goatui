"use client";

import { useState } from "react";

const ANSWER = "Cancel from Settings. You keep access until the period ends.";

export default function FaqCopyAnswer() {
  const [done, setDone] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium break-words">Can I cancel anytime?</p>
          <p className="mt-1 text-sm text-muted-foreground break-words">{ANSWER}</p>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(ANSWER).catch(() => {});
              setDone(true);
              setTimeout(() => setDone(false), 1800);
            }}
            className="mt-3 rounded-md border border-border px-3 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
          >
            Copy answer
          </button>
          <p role="status" className="mt-1 h-4 text-xs text-muted-foreground">{done ? "Copied" : ""}</p>
        </div>
      </div>
    </section>
  );
}
