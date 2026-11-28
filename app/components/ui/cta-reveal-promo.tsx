"use client";

import { useState } from "react";

export default function CtaRevealPromo() {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">20% off your first month</p>
          {shown ? (
            <div className="mt-3 flex flex-wrap items-center gap-2" aria-live="polite">
              <code className="rounded-md border border-dashed border-border px-2 py-1.5 font-mono text-sm">SAVE20</code>
              <button type="button" onClick={() => { navigator.clipboard?.writeText("SAVE20").catch(() => {}); setCopied(true); }} className="rounded-md border border-border px-3 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{copied ? "Copied" : "Copy"}</button>
            </div>
          ) : (
            <button type="button" onClick={() => setShown(true)} className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Reveal code</button>
          )}
        </div>
      </div>
    </section>
  );
}
